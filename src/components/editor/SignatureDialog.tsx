import { useEffect, useRef, useState } from 'react';
import { signatureFromCanvas, signatureFromImage } from '@/services/signature';
import { actions, notify, useStore } from '@/state/store';
import { Icon } from '@/components/ui/icons';

const W = 560;
const H = 220;

type Mode = 'draw' | 'upload';

function DrawPad({ canvasRef, onInk }: { canvasRef: React.RefObject<HTMLCanvasElement | null>; onInk: () => void }) {
  const last = useRef<{ x: number; y: number } | null>(null);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };

  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = pos(e);
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#10182b';
    ctx.beginPath();
    ctx.arc(last.current.x, last.current.y, 1.6 * (e.currentTarget.width / W), 0, Math.PI * 2);
    ctx.fill();
    onInk();
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!last.current) return;
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const p = pos(e);
    const mid = { x: (last.current.x + p.x) / 2, y: (last.current.y + p.y) / 2 };
    ctx.strokeStyle = '#10182b';
    ctx.lineWidth = 3.2 * (e.currentTarget.width / W);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.quadraticCurveTo(last.current.x, last.current.y, mid.x, mid.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  };

  return (
    <canvas
      ref={canvasRef}
      width={W * 2}
      height={H * 2}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={() => (last.current = null)}
      onPointerCancel={() => (last.current = null)}
      aria-label="Area menggambar tanda tangan"
      className="sg-pad"
      style={{ aspectRatio: `${W} / ${H}` }}
    />
  );
}

/** Buat tanda tangan dengan menggambar di layar (mouse, jari, atau pena) atau dari foto tanda tangan. */
export function SignatureDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const existing = useStore((s) => s.profile.tandaTangan);
  const [mode, setMode] = useState<Mode>('draw');
  const [inked, setInked] = useState(false);
  const [uploaded, setUploaded] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const clear = () => {
    const c = canvasRef.current;
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
    setInked(false);
    setUploaded('');
  };

  const onFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      setUploaded(await signatureFromImage(file));
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Gambar tidak bisa dibaca', 'error');
    }
    setBusy(false);
  };

  const save = () => {
    const png = mode === 'draw' ? (canvasRef.current ? signatureFromCanvas(canvasRef.current) : null) : uploaded || null;
    if (!png) {
      notify('Belum ada tanda tangan untuk disimpan', 'error');
      return;
    }
    actions.updateProfile({ tandaTangan: png });
    notify('Tanda tangan disimpan');
    onClose();
  };

  return (
    <dialog ref={ref} onClose={onClose} className="dlg" aria-labelledby="ttd-h">
      <h2 id="ttd-h">Tanda tanganmu</h2>
      <p className="mt-1.5">Tercetak di atas namamu pada bagian IV. Tersimpan hanya di browser ini.</p>
      <div className="sg-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'draw'} onClick={() => setMode('draw')}>Gambar di sini</button>
        <button type="button" role="tab" aria-selected={mode === 'upload'} onClick={() => setMode('upload')}>Dari foto</button>
      </div>
      <div className={mode === 'draw' ? '' : 'hidden'}><DrawPad canvasRef={canvasRef} onInk={() => setInked(true)} /></div>
      {mode === 'upload' && (
        <>
          <input ref={picker} type="file" accept="image/*" hidden onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ''; }} />
          <button type="button" onClick={() => picker.current?.click()} className="sg-foto">
            {uploaded ? <img src={uploaded} alt="Pratinjau tanda tangan" /> : <span>{busy ? 'Memproses foto' : 'Pilih foto tanda tangan'}<small>Tinta gelap di kertas putih, cahaya merata. Latarnya dihapus otomatis.</small></span>}
          </button>
        </>
      )}
      {existing && <p className="mt-3">Tanda tangan yang tersimpan sekarang akan diganti.</p>}
      <div className="dlg-end mt-5">
        <button type="button" className="btn mr-auto" onClick={clear} disabled={!inked && !uploaded}>Bersihkan</button>
        <button type="button" className="btn" onClick={onClose}>Batal</button>
        <button type="button" className="btn btn-utama" onClick={save} disabled={mode === 'draw' ? !inked : !uploaded}>Simpan tanda tangan</button>
      </div>
    </dialog>
  );
}

export function SignatureControl() {
  const sig = useStore((s) => s.profile.tandaTangan);
  const [open, setOpen] = useState(false);
  return (
    <div className="sg">
      <div>{sig ? <img src={sig} alt="Tanda tangan tersimpan" /> : <span>Dibiarkan kosong untuk tanda tangan basah</span>}</div>
      <button type="button" className="btn btn-garis" onClick={() => setOpen(true)}><Icon name="edit" size={19} />{sig ? 'Ganti' : 'Buat tanda tangan'}</button>
      {sig && <button type="button" className="link" onClick={() => actions.updateProfile({ tandaTangan: '' })}>Hapus</button>}
      {open && <SignatureDialog onClose={() => setOpen(false)} />}
    </div>
  );
}
