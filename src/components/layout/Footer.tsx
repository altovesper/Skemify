import { useRef } from 'react';
import { SCRIPTA } from '@/domain/brand';
import { LINK } from '@/domain/catalog';
import { importFiles } from '@/state/commands';
import { actions } from '@/state/store';
import { Icon } from '@/components/ui/icons';
import { useSamples } from '@/components/home/MapUtama';
import { ScriptaMark } from './ScriptaPromo';
import './footer.css';

/** Closing band of the landing, the progress page, and the value guide. */
export function Footer() {
  const picker = useRef<HTMLInputElement>(null);
  const sample = useSamples();
  const go = (v: 'form' | 'progress' | 'guide') => () => { actions.setView(v); document.querySelector('main')?.scrollTo(0, 0); };
  return (
    <footer className="ft">
      <input ref={picker} type="file" multiple accept="application/pdf,image/*" hidden onChange={(e) => { void importFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <div className="ft-top">
        <h2>Masih ada sertifikat yang belum masuk map?</h2>
        <button type="button" className="btn btn-hijau" onClick={() => picker.current?.click()}><Icon name="upload" size={20} />Pilih sertifikat</button>
      </div>
      <div className="ft-cols">
        <div className="ft-scripta">
          <ScriptaMark size={76} />
          <p>Dibangun oleh {SCRIPTA.team}. Butuh alat seperti ini untuk kampus atau organisasimu? <a className="link" href={SCRIPTA.mailto}>{SCRIPTA.email}</a></p>
        </div>
        <div>
          <h3>Pakai</h3>
          <button type="button" onClick={go('form')}>Isi formulir</button>
          <button type="button" disabled={sample.busy} onClick={() => void sample.run()}>Coba 3 sertifikat contoh</button>
          <button type="button" onClick={go('progress')}>Progres SKEM</button>
        </div>
        <div>
          <h3>Pelajari</h3>
          <button type="button" onClick={go('guide')}>Info nilai</button>
          <a href={LINK.pedoman} target="_blank" rel="noreferrer">Pedoman resmi</a>
          <a href={LINK.daftar} target="_blank" rel="noreferrer">Sistem pengajuan</a>
        </div>
        <div>
          <h3>Tentang</h3>
          <a href={SCRIPTA.siteUrl} target="_blank" rel="noreferrer">{SCRIPTA.site}</a>
          <a href="https://github.com/altovesper/Skemify" target="_blank" rel="noreferrer">Kode sumber</a>
        </div>
      </div>
      <p className="ft-fine">Skemify alat bantu mandiri dan tidak berafiliasi dengan PENS. Nilai resmi tetap yang tampil di Sistem Monitoring. Nama kegiatan dan penyelenggara pada contoh adalah karangan.</p>
    </footer>
  );
}
