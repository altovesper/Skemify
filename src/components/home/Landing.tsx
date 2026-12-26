import { useRef } from 'react';
import { LINK } from '@/domain/catalog';
import { SCRIPTA } from '@/domain/brand';
import { importFiles } from '@/state/commands';
import { actions, useStore } from '@/state/store';
import { ScriptaMark } from '@/components/layout/ScriptaPromo';
import { Icon } from '@/components/ui/icons';
import { FormSheet } from '@/components/editor/FormSheet';
import { Start, useSamples } from '@/components/editor/Start';
import { FormCount } from './FormCount';
import { CertificateWalk } from './CertificateWalk';
import './landing.css';

export function Landing() {
  const picker = useRef<HTMLInputElement>(null);
  const profile = useStore((s) => s.profile);
  const sample = useSamples();
  const pick = () => picker.current?.click();
  const nama = profile.nama.trim();
  const nrp = profile.nrp.trim();
  return (
    <div className="lp">
      <input ref={picker} type="file" multiple accept="application/pdf,image/*" hidden onChange={(e) => { void importFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />

      <section className="desk desk-ground">
        <Start>
          <h1>Sertifikatmu jadi formulir SKEM.</h1>
          <p className="start-lead">Taruh berkasnya, periksa isinya, unduh PDF-nya. Tanpa akun, dan berkasmu tetap di browser ini.</p>
        </Start>
        <FormSheet profile={profile} entry={null} />
      </section>

      <section className="ply ply-pink" id="hitung"><FormCount /></section>

      <section className="ply" style={{ '--next': '#cfead8' } as React.CSSProperties} id="cara">
        <h2>Dari sertifikat ke formulir, baris demi baris</h2>
        <p className="lp-lead">Yang dibaca adalah teks di dalam PDF. Geser untuk melihat setiap baris berpindah ke kolomnya.</p>
        <CertificateWalk nama={nama} nrp={nrp} />
      </section>

      <section className="ply ply-green" id="dibuat">
        <h2>Semuanya terjadi di browsermu</h2>
        <div className="made">
          <div>
            <h3>Perjalanan satu berkas</h3>
            <ul>
              <li>pdf.js membaca lapisan teks sertifikat.</li>
              <li>Tanggal, tempat, dan penyelenggara dicocokkan dengan pola kalimat sertifikat.</li>
              <li>pdf-lib menulis isian ke PDF formulir resmi, bukan ke gambar tiruan.</li>
              <li>Pratinjau dan unduhan berasal dari mesin yang sama.</li>
            </ul>
          </div>
          <div>
            <h3>Yang disimpan</h3>
            <ul>
              <li>Profil dan daftar kegiatan, di penyimpanan browser.</li>
              <li>Berkas bukti, di IndexedDB.</li>
              <li>Tidak ada akun dan tidak ada server yang menerimanya.</li>
              <li>Cadangan bisa diunduh sebagai satu berkas dari menu Data.</li>
            </ul>
          </div>
          <div>
            <h3>Yang sengaja tidak dibuat</h3>
            <ul>
              <li>Membaca sertifikat berupa foto. Fotonya tetap bisa dilampirkan, isinya kamu ketik.</li>
              <li>Mengisi kolom verifikasi. Itu hak Dosen Wali.</li>
              <li>Mengirim pengajuan. Kamu sendiri yang mengajukannya di sistem PENS.</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="close-top">
          <h2>Masih ada sertifikat yang belum diisi?</h2>
          <button type="button" className="lp-btn lp-btn-main" onClick={pick}><Icon name="upload" size={20} /> Pilih sertifikat</button>
        </div>
        <div className="lp-links">
          <div className="scripta">
            <ScriptaMark size={52} />
            <p>Dibangun oleh {SCRIPTA.team}.<br />Butuh alat seperti ini untuk kampus atau organisasimu?<br /><a href={SCRIPTA.mailto}>{SCRIPTA.email}</a></p>
          </div>
          <div>
            <h3>Coba</h3>
            <ul>
              <li><button type="button" onClick={() => void sample.run()} disabled={sample.busy}>3 sertifikat contoh</button></li>
              <li><button type="button" onClick={() => actions.setView('progress')}>Progres SKEM</button></li>
            </ul>
          </div>
          <div>
            <h3>Pelajari</h3>
            <ul>
              <li><button type="button" onClick={() => actions.setView('guide')}>Info nilai SKEM</button></li>
              <li><a href={LINK.pedoman} target="_blank" rel="noreferrer">Pedoman resmi</a></li>
              <li><a href={LINK.daftar} target="_blank" rel="noreferrer">Sistem pengajuan</a></li>
            </ul>
          </div>
          <div>
            <h3>Tentang</h3>
            <ul>
              <li><a href={SCRIPTA.siteUrl} target="_blank" rel="noreferrer">{SCRIPTA.site}</a></li>
              <li><a href="https://github.com/altovesper/Skemify" target="_blank" rel="noreferrer">Kode sumber</a></li>
            </ul>
          </div>
        </div>
        <p className="fine">Skemify adalah alat bantu mandiri dan tidak berafiliasi dengan PENS. Nilai resmi tetap yang tampil di Sistem Monitoring. Nama kegiatan dan penyelenggara pada contoh adalah karangan.</p>
      </footer>
    </div>
  );
}
