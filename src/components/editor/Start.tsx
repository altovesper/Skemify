import { useRef, useState, type ReactNode } from 'react';
import { CATALOG } from '@/domain/catalog';
import { fmtKredit } from '@/domain/progress';
import { importFiles } from '@/state/commands';
import { actions, notify } from '@/state/store';
import { ROSETTE } from '@/components/home/rosette';
import './sheet.css';

const SHORT: Record<string, string> = { mentoring: 'Mentoring', organisasi: 'Organisasi', penalaran: 'Seminar, lomba, karya', 'minat-bakat': 'Minat dan bakat', lainnya: 'Lainnya' };

export function useSamples() {
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    try {
      const { sampleCertificates } = await import('@/services/samples');
      await importFiles(await sampleCertificates());
    } catch {
      notify('Contoh gagal dibuat. Muat ulang halaman, atau pilih sertifikatmu sendiri.', 'error');
    }
    setBusy(false);
  };
  return { busy, run };
}

/** Both ways to begin a form: drop certificates, or pick the kind of activity. */
export function Start({ children }: { children: ReactNode }) {
  const picker = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const sample = useSamples();
  return (
    <div className="start">
      {children}
      <input ref={picker} type="file" multiple accept="application/pdf,image/*" hidden onChange={(e) => { void importFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <button
        type="button"
        data-dropzone
        className={`cert-in ${over ? 'is-over' : ''}`}
        onClick={() => picker.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setOver(false); void importFiles(Array.from(e.dataTransfer.files)); }}
      >
        <span className="c2" />
        <span className="c1">
          <span><b>{over ? 'Lepas di sini' : 'Taruh sertifikat di sini'}</b><small>Klik atau seret. PDF, JPG, atau PNG, boleh banyak sekaligus.</small></span>
          <svg viewBox="0 0 300 300" aria-hidden="true"><path d={ROSETTE} /></svg>
        </span>
      </button>
      <p className="start-alt">Belum pegang sertifikat? <button type="button" disabled={sample.busy} onClick={() => void sample.run()}>{sample.busy ? 'Menyiapkan contoh' : 'Coba dengan 3 contoh'}</button></p>
      <div className="kinds">
        <p>Atau mulai dari jenis kegiatan</p>
        <ul>
          {CATALOG.map((c) => (
            <li key={c.id}><button type="button" title={c.hint} onClick={() => actions.addEntry(c.id)}>{SHORT[c.id] ?? c.label}{c.kredit != null && <small>{fmtKredit(c.kredit)}</small>}</button></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
