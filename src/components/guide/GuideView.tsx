import { LINK, getCatalog } from '@/domain/catalog';
import { ALUR, DASAR_HUKUM, FAQ, KESALAHAN_UMUM, KETENTUAN, KETENTUAN_UMUM, PERALIHAN, PJJ, SUMBER } from '@/domain/guide';
import { TINGKAT_DEFINISI } from '@/domain/nilai';
import { fmtKredit } from '@/domain/progress';
import { WAJIB, rupaOf } from '@/domain/rupa';
import { actions, useStore } from '@/state/store';
import { MapKegiatan } from '@/components/gambar/Isi';
import { Footer } from '@/components/layout/Footer';
import { Icon } from '@/components/ui/icons';
import { CariNilai } from './CariNilai';
import './guide.css';

/** How far participants come from, as rings around one campus. */
function Lingkar({ n }: { n: number }) {
  const c = ['#fff', '#ffd45e', '#ff94bd', '#6cb2ff'];
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true">
      {[3, 2, 1, 0].map((i) => <circle key={i} cx="80" cy="80" r={20 + i * 18} fill={i <= n ? c[i] : 'none'} stroke="#12281c" strokeWidth={i <= n ? 0 : 2} strokeDasharray="4 6" opacity={i <= n ? 1 : 0.45} />)}
      <path d="M68 88V77l12-8 12 8v11z" fill="#12281c" />
      <path d="M76 88v-7h8v7z" fill="#fff" />
    </svg>
  );
}

const Daftar = ({ judul, isi }: { judul: string; isi: string[] }) => <div><h3>{judul}</h3><ul>{isi.map((t) => <li key={t}>{t}</li>)}</ul></div>;

export function GuideView() {
  const entries = useStore((s) => s.entries);
  const owned = new Set(entries.filter((e) => e.status !== 'ditolak').map((e) => e.kategori));
  return (
    <div className="gd">
      <section className="gd-top">
        <h1>Kegiatanmu bernilai berapa?</h1>
        <p>Dihitung dari jenis kegiatan, tingkat, dan peranmu. Angkanya dari pedoman SKEM PENS 2026, program reguler.</p>
        <CariNilai />
      </section>

      <section>
        <h2>Lima yang wajib</h2>
        <p className="gd-lead">Nilainya tetap, totalnya 1,75. Sisa 1,25 kamu kumpulkan dari kegiatan pilihan di atas.</p>
        <ul className="gd-wajib">
          {WAJIB.map((id) => (
            <li key={id} style={{ '--m': rupaOf(id).muda } as React.CSSProperties}>
              <MapKegiatan kategori={id} />
              <h3>{getCatalog(id).label}</h3>
              <b>{fmtKredit(getCatalog(id).kredit ?? 0)}</b>
              {owned.has(id) ? <p><Icon name="check" size={18} />Sudah ada formulirnya</p> : <button type="button" className="link" onClick={() => actions.addEntry(id)}>Buat formulirnya</button>}
            </li>
          ))}
        </ul>
      </section>

      <section className="gd-tingkat">
        <h2>Tingkat dilihat dari asal peserta, bukan tempat acaranya</h2>
        <ul>
          {[...TINGKAT_DEFINISI].reverse().map((t, i) => <li key={t.tingkat}><Lingkar n={i} /><h3>{t.tingkat}</h3><p>{t.aturan}</p></li>)}
        </ul>
      </section>

      <section>
        <h2>Dari kegiatan sampai nilainya tercatat</h2>
        <ol className="gd-alur">
          {ALUR.map((a, i) => <li key={a.judul}><b>{i + 1}</b><div><h3>{a.judul}</h3><p>{a.isi}</p>{a.tautan && <a className="link" href={a.tautan.href} target="_blank" rel="noreferrer">{a.tautan.teks}</a>}</div></li>)}
        </ol>
      </section>

      <section className="gd-salah">
        <h2>Yang sering bikin formulir dikembalikan</h2>
        <ul>{KESALAHAN_UMUM.map((k) => <li key={k.judul}><Icon name="close" size={26} /><div><h3>{k.judul}</h3><p>{k.isi}</p></div></li>)}</ul>
      </section>

      <section className="gd-tanya">
        <div>
          <h2>Pertanyaan yang sering muncul</h2>
          <p className="gd-lead">Pedoman bisa berubah. Kalau ragu, cek langsung ke sumber resminya.</p>
          <ul className="gd-resmi">
            {[['Pedoman SKEM terbaru', LINK.pedoman], ['Sistem pengajuan', LINK.daftar], ['Sistem monitoring', LINK.monitor]].map(([t, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{t}<Icon name="link" size={19} /></a></li>)}
          </ul>
        </div>
        <div>{FAQ.map((f, i) => <details key={f.tanya} open={i === 0}><summary>{f.tanya}<Icon name="chevron" size={20} /></summary><p>{f.jawab}</p></details>)}</div>
      </section>

      <section className="gd-aturan">
        <h2>Aturan lengkapnya</h2>
        <div>
          <Daftar judul="Ketentuan umum" isi={KETENTUAN_UMUM} />
          <div><h3>Akibatnya kalau dilanggar</h3><dl>{KETENTUAN.map((k) => <div key={k.kondisi}><dt>{k.kondisi}</dt><dd>{k.dampak}</dd></div>)}</dl></div>
          <Daftar judul="Ketentuan peralihan" isi={PERALIHAN} />
          <Daftar judul="Bedanya program PJJ" isi={PJJ} />
        </div>
        <p className="gd-sumber">Sumber: {SUMBER.join('. ')}. Dasar: {DASAR_HUKUM.join('; ')}.</p>
      </section>
      <Footer />
    </div>
  );
}
