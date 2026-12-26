import { useEffect, useRef, useState } from 'react';
import type { Attachment, Entry } from '@/domain/types';
import { getFile, storeFile } from '@/services/files';
import { loadPdfjs } from '@/services/pdfjs';
import { actions, notify } from '@/state/store';
import { Icon } from '@/components/ui/icons';
import type { Bacaan } from './useBacaan';

const size = (n: number) => (n > 1_048_576 ? `${(n / 1_048_576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

async function draw(blob: Blob): Promise<string> {
  if (blob.type !== 'application/pdf') return URL.createObjectURL(blob);
  const pdfjs = await loadPdfjs();
  const task = pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) });
  try {
    const page = await (await task.promise).getPage(1);
    const viewport = page.getViewport({ scale: 640 / page.getViewport({ scale: 1 }).width });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvas, viewport }).promise;
    return canvas.toDataURL('image/jpeg', 0.86);
  } finally {
    await task.destroy();
  }
}

/** First page of the proof, so you can check the fields against it. */
function Lembar({ file }: { file: Attachment }) {
  const [src, setSrc] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let alive = true;
    let url = '';
    void getFile(file.id).then((b) => (b ? draw(b) : Promise.reject(new Error('missing')))).then((u) => { url = u; if (alive) setSrc(u); }).catch(() => alive && setGone(true));
    return () => { alive = false; if (url.startsWith('blob:')) URL.revokeObjectURL(url); };
  }, [file.id]);
  if (gone) return <p className="bk-gone">Berkas ini tidak bisa ditampilkan. Hapus, lalu lampirkan lagi.</p>;
  return src ? <img src={src} alt={`Halaman pertama ${file.name}`} /> : <div className="bk-wait" aria-label="Memuat bukti" />;
}

export function Bukti({ entry }: { entry: Entry }) {
  const picker = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const empty = entry.files.length === 0;

  const add = async (files: File[]) => {
    if (!files.length) return;
    setBusy(true);
    for (const f of files) {
      try {
        actions.attach(entry.id, [(await storeFile(f)).attachment]);
      } catch (e) {
        notify(e instanceof Error ? e.message : 'Gagal menambah berkas', 'error');
      }
    }
    setBusy(false);
  };

  return (
    <div className={`bk ${empty ? 'is-empty' : ''}`}>
      <input ref={picker} type="file" accept="application/pdf,image/*" multiple hidden onChange={(e) => { void add(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      {!empty && <div className="bk-lembar"><Lembar key={entry.files[0].id} file={entry.files[0]} /></div>}
      <div className="bk-list">
        {!empty && (
          <ul>
            {entry.files.map((f) => (
              <li key={f.id}><span title={f.name}>{f.name}<small>{size(f.size)}</small></span><button type="button" aria-label={`Hapus ${f.name}`} onClick={() => void actions.detach(entry.id, f.id)}><Icon name="close" size={18} /></button></li>
            ))}
          </ul>
        )}
        <button
          type="button"
          data-dropzone
          data-blank={empty || undefined}
          className={`bk-drop ${over ? 'is-over' : ''}`}
          onClick={() => picker.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setOver(false); void add(Array.from(e.dataTransfer.files)); }}
        >
          <Icon name="upload" size={22} />
          <span>{busy ? 'Memproses berkas' : over ? 'Lepas di sini' : empty ? 'Lampirkan sertifikat atau surat' : 'Tambah bukti lain'}<small>Tercetak di belakang formulir.</small></span>
        </button>
      </div>
    </div>
  );
}

/** Every line of the certificate, for when the right one was not recognised. */
export function SemuaTeks({ baca, fill }: { baca: Bacaan; fill: (patch: Partial<Entry>) => void }) {
  if (!baca?.lines.length) return null;
  return (
    <details className="tx">
      <summary>Ambil dari teks sertifikat</summary>
      <ul className="scroll-thin">
        {baca.lines.map((l, i) => (
          <li key={`${i}-${l}`}><p>{l}</p>
            <span>
              <button type="button" className="link" onClick={() => fill({ nama: l })}>Jadikan nama</button>
              <button type="button" className="link" onClick={() => fill({ penyelenggara: l })}>Penyelenggara</button>
              <button type="button" className="link" onClick={() => fill({ lokasi: l })}>Lokasi</button>
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
