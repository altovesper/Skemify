import { useRef, useState } from 'react';
import { CATALOG } from '@/domain/catalog';
import { CONTOH } from '@/domain/contoh';
import { fmtKredit } from '@/domain/progress';
import { rupaOf } from '@/domain/rupa';
import { importFiles } from '@/state/commands';
import { actions, notify, useStore } from '@/state/store';
import { MapKegiatan } from '@/components/gambar/Isi';
import { Sertifikat } from '@/components/gambar/Sertifikat';
import { Icon } from '@/components/ui/icons';
import './map.css';

export function useSamples() {
  const [busy, setBusy] = useState(false);
  const run = async (only?: number) => {
    setBusy(true);
    try {
      const { sampleCertificates } = await import('@/services/samples');
      await importFiles(await sampleCertificates(only));
    } catch {
      notify('Contoh gagal dibuat. Muat ulang halaman, atau pilih sertifikatmu sendiri.', 'error');
    }
    setBusy(false);
  };
  return { busy, run };
}

const LABEL = [
  ['nama', 'Nama', 'Nama lengkapmu', 'name'],
  ['nrp', 'NRP', 'Nomor mahasiswa', 'off'],
  ['prodi', 'Prodi', 'D3 Teknik Informatika', 'off'],
  ['departemen', 'Dept.', 'Departemen prodimu', 'off'],
] as const;

/** The paper label on the folder. What is written here once is printed on every form. */
function LabelMap() {
  const profile = useStore((s) => s.profile);
  return (
    <div className="mp-label">
      <p>Tulis sekali, dipakai di semua formulir</p>
      {LABEL.map(([k, label, ph, auto]) => (
        <label key={k}>
          <span>{label}</span>
          <input value={profile[k]} placeholder={ph} autoComplete={auto} inputMode={k === 'nrp' ? 'numeric' : undefined} onChange={(e) => actions.updateProfile({ [k]: e.target.value })} />
        </label>
      ))}
    </div>
  );
}

/** The open folder: drop certificates in it, pull a sample out of it, or write the label. */
export function MapUtama({ children }: { children: React.ReactNode }) {
  const picker = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const sample = useSamples();
  return (
    <div
      className={`mp ${over ? 'is-over' : ''}`}
      data-dropzone
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
      onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setOver(false); void importFiles(Array.from(e.dataTransfer.files)); }}
    >
      <input ref={picker} type="file" multiple accept="application/pdf,image/*" hidden onChange={(e) => { void importFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <div className="mp-top">
        <div className="mp-say">{children}</div>
        <div className="mp-tab" aria-hidden="true" />
        <div className="mp-certs">
          {CONTOH.map((c, i) => (
            <button key={c.file} type="button" disabled={sample.busy} aria-label={`Coba dengan contoh ${c.judul}`} onClick={() => void sample.run(i)}><Sertifikat c={c} /></button>
          ))}
        </div>
      </div>
      <div className="mp-flap">
        <button type="button" className="mp-in" onClick={() => picker.current?.click()}>
          <b>{over ? 'Lepas, langsung jadi formulir' : 'Taruh sertifikatmu di map ini'}</b>
          <span className="mp-sub">PDF, JPG, atau PNG. Boleh banyak sekaligus.</span>
          <span className="btn btn-utama"><Icon name="upload" size={20} />Pilih sertifikat</span>
        </button>
        <p className="mp-alt">Belum pegang sertifikat? <button type="button" className="link" disabled={sample.busy} onClick={() => void sample.run()}>{sample.busy ? 'Menyiapkan contoh' : 'Coba dengan 3 contoh'}</button></p>
        <LabelMap />
      </div>
    </div>
  );
}

/** Start without a certificate: nine folders, one per kind of activity. */
export function RakKegiatan() {
  return (
    <ul className="rak">
      {CATALOG.map((c) => (
        <li key={c.id}>
          <button type="button" title={c.hint} onClick={() => actions.addEntry(c.id)}>
            <MapKegiatan kategori={c.id} />
            <b>{rupaOf(c.id).pendek}</b>
            <span>{c.kredit != null ? fmtKredit(c.kredit) : 'sesuai peran'}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
