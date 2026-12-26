import { useStore } from '@/state/store';
import { MapKegiatan } from '@/components/gambar/Isi';

export function Toast() {
  const notice = useStore((s) => s.notice);
  return (
    <div role="status" className="ov-toast-host">
      {notice && <p className={`ov-toast ${notice.tone === 'error' ? 'is-error' : ''}`}>{notice.text}</p>}
    </div>
  );
}

export function DropOverlay({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="ov-drop">
      <div><MapKegiatan kategori="mentoring" kosong /><h2>Lepas, langsung jadi formulir</h2><p>Satu formulir untuk satu berkas.</p></div>
    </div>
  );
}
