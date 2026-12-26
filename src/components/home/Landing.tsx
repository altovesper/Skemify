import { useRef, useState } from 'react';
import { CATALOG, KOMPONEN_INFO, LINK } from '@/domain/catalog';
import { SCRIPTA } from '@/domain/brand';
import { fmtKredit } from '@/domain/progress';
import { importFiles } from '@/state/commands';
import { actions, notify, useStore } from '@/state/store';
import { ScriptaMark } from '@/components/layout/ScriptaPromo';
import { Icon } from '@/components/ui/icons';
import { FormCount } from './FormCount';
import { CertificateWalk } from './CertificateWalk';
import './landing.css';

const COPIES = [
  { paper: '#F7C6D3', kegiatan: 'Webinar Keamanan' },
  { paper: '#FFDD55', kegiatan: 'Workshop Antarmuka' },
  { paper: '#BFE3CB', kegiatan: 'LKMM Pra-TD' },
  { paper: '#BBD9F2', kegiatan: 'Mentoring Keagamaan' },
];

const PAIRS: Array<[string, string]> = [
  ['Nama, NRP, dan prodi diketik lagi', 'Profil diisi sekali, lalu masuk ke semua formulir bersama tanda tanganmu.'],
  ['Satu sertifikat, satu formulir kosong', 'Jatuhkan semuanya sekaligus. Setiap berkas menjadi satu formulir.'],
  ['Tanggal dan penyelenggara disalin dengan mata', 'Teks di dalam PDF dibaca, dan kolomnya terisi. Kamu tinggal memeriksa.'],
  ['Mencari nilai kredit di lampiran pedoman', 'Pilih jenis kegiatan, tingkat, dan peran. Nilainya diambil dari tabel Lampiran 2.'],
  ['Lampiran ditempel dan diatur ulang', 'Sertifikat masuk ke halaman lampiran dengan ukuran yang sudah disesuaikan.'],
  ['Tidak tahu sudah sampai mana', 'Progres menuju 3,0 dihitung per komponen, dari draf sampai disetujui.'],
];

function useImport() {
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    try {
      const { sampleCertificates } = await import('@/services/samples');
      await importFiles(await sampleCertificates());
    } catch {
      setBusy(false);
      notify('Contoh gagal dibuat. Muat ulang halaman, atau pilih sertifikatmu sendiri.', 'error');
    }
  };
  return { busy, run };
}

export function Landing() {
  const picker = useRef<HTMLInputElement>(null);
  const profile = useStore((s) => s.profile);
  const sample = useImport();
  const [touched, setTouched] = useState(false);
  const pick = () => picker.current?.click();
  const nama = profile.nama.trim();
  const nrp = profile.nrp.trim();
  const write = (patch: Partial<typeof profile>) => {
    setTouched(true);
    actions.updateProfile(patch);
  };

  return (
    <div className="lp">
      <input ref={picker} type="file" multiple accept="application/pdf,image/*" hidden onChange={(e) => { void importFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />

      <section className="ply ply-carbon hero">
        <div className="hero-ghost" aria-hidden="true" />
        <div>
          <h1>Tulis sekali, tembus ke semua formulir.</h1>
          <p className="lp-lead">Skemify mengisi formulir SKEM PENS dari sertifikatmu. Kamu tinggal memeriksa, mencetak, dan meminta tanda tangan.</p>
          <div className="hero-acts">
            <button type="button" className="lp-btn lp-btn-main" onClick={pick}>
              <Icon name="upload" size={20} /> Pilih sertifikat
            </button>
            <button type="button" className="lp-btn" onClick={() => void sample.run()} disabled={sample.busy}>
              {sample.busy ? 'Menyiapkan contoh' : 'Coba dengan 3 contoh'}
            </button>
          </div>
          <p className="hero-note">Bisa juga diseret ke mana saja di halaman ini. PDF, JPG, atau PNG, banyak sekaligus. Berkasmu tetap di browser ini.</p>
        </div>

        <div className="stack">
          <div className="sheet sheet-top">
            <p className="sheet-head"><span>Tulis di lembar ini</span><span>Tersimpan di browser</span></p>
            <div className="form-grid">
              <label className="form-row">
                <span>Nama</span>
                <input value={profile.nama} onChange={(e) => write({ nama: e.target.value })} placeholder="Ketik namamu" autoComplete="name" maxLength={80} />
              </label>
              <label className="form-row">
                <span>NRP</span>
                <input value={profile.nrp} onChange={(e) => write({ nrp: e.target.value })} placeholder="Isi NRP" inputMode="numeric" autoComplete="off" maxLength={20} />
              </label>
            </div>
          </div>
          {COPIES.map((c, i) => (
            <div key={c.kegiatan} className="sheet copy" style={{ '--i': i + 1, '--paper': c.paper } as React.CSSProperties}>
              <p>
                <small>{nrp ? `NRP ${nrp}` : 'Nama'}</small>
                <span key={nama} className={`typed ${nama ? '' : 'is-empty'} ${touched ? 'is-live' : ''}`}>{nama || 'namamu di sini'}</span>
              </p>
              <p>
                <small>Kegiatan</small>
                <span className="typed">{c.kegiatan}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="ply" style={{ '--next': '#f9d3dd' } as React.CSSProperties} id="jenis">
        <h2>Belum pegang sertifikatnya? Mulai dari jenis kegiatan.</h2>
        <p className="lp-lead">Setiap pilihan membuka formulir. Nama dan nilai kegiatan wajib sudah terisi.</p>
        <div className="cat">
          {([1, 2, 3] as const).map((k) => (
            <div key={k} className={`cat-${k}`}>
              <h3>Komponen {k}<span>{KOMPONEN_INFO[k].nama}</span></h3>
              <ul>
                {CATALOG.filter((c) => c.komponen === k).map((c) => (
                  <li key={c.id}>
                    <button type="button" onClick={() => actions.addEntry(c.id)}>
                      <span>{c.label}{k === 3 && <small>{c.hint}</small>}</span>
                      {c.kredit != null && <b>{fmtKredit(c.kredit)}</b>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="ply ply-pink" id="hitung"><FormCount /></section>

      <section className="ply" style={{ '--next': '#ffe98f' } as React.CSSProperties} id="cara">
        <h2>Dari sertifikat ke formulir, baris demi baris</h2>
        <p className="lp-lead">Yang dibaca adalah teks di dalam PDF. Geser untuk melihat setiap baris berpindah ke kolomnya.</p>
        <CertificateWalk nama={nama} nrp={nrp} />
      </section>

      <section className="ply ply-yellow" style={{ '--next': '#cfead8' } as React.CSSProperties}>
        <h2>Yang biasanya berulang, dan yang menggantikannya</h2>
        <dl className="pairs">
          {PAIRS.map(([a, b]) => (
            <div key={a}><dt>{a}</dt><i aria-hidden="true">:</i><dd>{b}</dd></div>
          ))}
        </dl>
      </section>

      <section className="ply ply-green" style={{ '--next': '#1c1f4a' } as React.CSSProperties} id="dibuat">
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

      <footer className="ply ply-carbon" style={{ '--next': 'transparent' } as React.CSSProperties}>
        <div className="close-top">
          <h2>Sertifikatnya sudah ada. Formulirnya tinggal sebentar.</h2>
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
              <li><a href="#jenis">Jenis kegiatan</a></li>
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
