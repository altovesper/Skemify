import { useState } from 'react';
import { LINK, TARGET_SKEM, getCatalog } from '@/domain/catalog';
import { CONTOH } from '@/domain/contoh';
import { nilaiOf } from '@/domain/nilai';
import { fmtKredit } from '@/domain/progress';
import { WAJIB, rupaOf } from '@/domain/rupa';
import { actions, useStore } from '@/state/store';
import { Footer } from '@/components/layout/Footer';
import { Sertifikat } from '@/components/gambar/Sertifikat';
import { Tumpukan, type Lapis } from '@/components/gambar/Tumpukan';
import { GambarLangkah } from '@/components/gambar/Langkah';
import { MapUtama, RakKegiatan } from './MapUtama';
import './landing.css';

const REQUIRED: Lapis[] = WAJIB.map((id) => ({ id, kategori: id, kredit: getCatalog(id).kredit ?? 0, judul: rupaOf(id).pendek }));
const REST = Math.round((TARGET_SKEM - REQUIRED.reduce((a, l) => a + l.kredit, 0)) * 1000) / 1000;

const PILIHAN = [
  { text: 'Peserta daring seminar kampus', id: 'pen-seminar', tingkat: 'Kampus', peran: 'Peserta Daring', kategori: 'penalaran' },
  { text: 'Peserta luring seminar kampus', id: 'pen-seminar', tingkat: 'Kampus', peran: 'Peserta Luring', kategori: 'penalaran' },
  { text: 'Anggota panitia tingkat kampus', id: 'org-panitia', tingkat: 'Kampus', peran: 'Anggota Panitia', kategori: 'organisasi' },
  { text: 'Peserta luring seminar internasional', id: 'pen-seminar', tingkat: 'Internasional', peran: 'Peserta Luring', kategori: 'penalaran' },
  { text: 'Anggota pengurus himpunan', id: 'org-pengurus', tingkat: 'Program Studi (Hima)', peran: 'Anggota Pengurus', kategori: 'organisasi' },
].map((c) => ({ ...c, nilai: nilaiOf(c.id, c.tingkat, c.peran) ?? 0 }));

/** The pile is always 3,0 high. What changes is how many folders it takes to get there. */
function Hitung() {
  const [i, setI] = useState(0);
  const { nilai, kategori } = PILIHAN[i];
  const n = Math.ceil(REST / nilai - 1e-9);
  const total = REQUIRED.length + n;
  const lapis = [...REQUIRED, ...Array.from({ length: n }, (_, k): Lapis => ({ id: `x${k}`, kategori, kredit: nilai, judul: PILIHAN[i].text }))];
  return (
    <section className="ld-hitung">
      <div>
        <h2>Lulus butuh setumpuk formulir</h2>
        <p className="ld-lead">Syaratnya {fmtKredit(TARGET_SKEM)} SKEM. Lima kegiatan wajib memberi {fmtKredit(TARGET_SKEM - REST)}, sisanya kamu kumpulkan sendiri, dan setiap kegiatan punya formulirnya sendiri. Yang paling sering kamu ikuti apa?</p>
        <fieldset>
          <legend className="sr-only">Kegiatan yang paling sering diikuti</legend>
          {PILIHAN.map((c, k) => (
            <label key={c.text}><input type="radio" name="pilihan" checked={k === i} onChange={() => setI(k)} /><span>{c.text}</span><b>{fmtKredit(c.nilai)}</b></label>
          ))}
        </fieldset>
        <p className="ld-hasil" aria-live="polite"><b>{total} formulir</b><span>Nama, NRP, prodi, dan departemen diketik {total * 4} kali. Di Skemify cukup sekali, di label map.</span></p>
        <p className="ld-src">Nilai dari Lampiran 2 <a className="link" href={LINK.pedoman} target="_blank" rel="noreferrer">Pedoman SKEM PENS</a>, 2 Juni 2026, program reguler.</p>
      </div>
      <Tumpukan lapis={lapis} label={`Tumpukan ${total} map sampai 3,0 SKEM`} />
    </section>
  );
}

const C = CONTOH[0];
const BARIS = [
  { id: 'judul', kolom: 'Nama Kegiatan', isi: C.judul, y: 252, h: 54, w: 508, warna: '#ffd45e' },
  { id: 'tanggal', kolom: 'Tanggal Kegiatan', isi: C.tanggal, y: 367, h: 31, w: 210, warna: '#ffb3cf' },
  { id: 'tempat', kolom: 'Lokasi / Platform', isi: C.tempat, y: 398, h: 30, w: 222, warna: '#a6d2ff' },
  { id: 'penyelenggara', kolom: 'Penyelenggara', isi: C.penyelenggara, y: 428, h: 31, w: 354, warna: '#a5e6c3' },
];

/** Same words, two papers: the marks carry the colour of the row they end up in. */
function Terbaca() {
  const profile = useStore((s) => s.profile);
  const [on, setOn] = useState<string | null>(null);
  const isi = (v: string) => (v.trim() ? <dd>{v}</dd> : <dd className="is-kosong">Dari label mapmu</dd>);
  return (
    <div className="tb" onPointerLeave={() => setOn(null)}>
      <figure>
        <figcaption>Yang kamu taruh</figcaption>
        <div className="tb-cert">
          <Sertifikat c={C} />
          <svg viewBox="0 0 842 595" aria-hidden="true">
            {BARIS.map((b) => <rect key={b.id} x="86" y={b.y} width={b.w} height={b.h} rx="6" fill={b.warna} opacity={on && on !== b.id ? 0.15 : 1} onPointerEnter={() => setOn(b.id)} />)}
          </svg>
        </div>
      </figure>
      <figure>
        <figcaption>Yang kamu cetak</figcaption>
        <dl>
          <div><dt>Nama Lengkap</dt>{isi(profile.nama)}</div>
          <div><dt>NRP</dt>{isi(profile.nrp)}</div>
          {BARIS.map((b) => <div key={b.id} onPointerEnter={() => setOn(b.id)} className={on && on !== b.id ? 'is-dim' : ''}><dt>{b.kolom}</dt><dd><mark style={{ background: b.warna }}>{b.isi}</mark></dd></div>)}
          <div><dt>Jenis Lampiran Bukti</dt><dd>Sertifikat</dd></div>
        </dl>
      </figure>
    </div>
  );
}

const LANGKAH = [
  { id: 'taruh', judul: 'Taruh semuanya', isi: 'Sepuluh sertifikat jadi sepuluh formulir. Bukti tiap kegiatan langsung menempel di belakangnya.' },
  { id: 'periksa', judul: 'Periksa isinya', isi: 'PDF resminya tampil di samping isian dan ikut berubah saat kamu mengetik.' },
  { id: 'cetak', judul: 'Unduh dan minta tanda tangan', isi: 'Satu PDF gabungan untuk dicetak, atau ZIP berisi satu berkas per kegiatan.' },
  { id: 'ajukan', judul: 'Ajukan, lalu pantau', isi: 'Salin isiannya ke sistem PENS, tandai yang disetujui, dan lihat tumpukanmu naik ke 3,0.' },
] as const;

export function Landing() {
  return (
    <div className="ld">
      <section className="ld-hero">
        <MapUtama>
          <h1>Sertifikat masuk, formulir SKEM jadi.</h1>
          <p>Untuk mahasiswa PENS. Tanpa akun, dan berkasmu tidak keluar dari browser ini.</p>
        </MapUtama>
        <h2 className="ld-rak">Atau mulai dari kegiatannya</h2>
        <RakKegiatan />
      </section>

      <Hitung />

      <section className="ld-baca">
        <h2>Skemify membaca sertifikatmu, kamu tinggal memeriksa</h2>
        <p className="ld-lead">Judul, tanggal, tempat, dan penyelenggara dipindahkan ke barisnya masing-masing. Kalau ada beberapa tanggal, kamu yang memilih.</p>
        <Terbaca />
      </section>

      <section className="ld-jalan">
        <h2>Dari map sampai disetujui</h2>
        <ol>
          {LANGKAH.map((l) => <li key={l.id}><GambarLangkah id={l.id} /><h3>{l.judul}</h3><p>{l.isi}</p></li>)}
        </ol>
      </section>

      <section className="ld-buat">
        <div>
          <h2>Semuanya terjadi di browsermu</h2>
          <p className="ld-lead">Tidak ada server yang menerima sertifikat atau NRP-mu, dan tidak ada akun yang harus kamu buat.</p>
          <button type="button" className="btn btn-utama" onClick={() => actions.setView('guide')}>Lihat nilai tiap kegiatan</button>
        </div>
        <dl>
          <div><dt>pdf.js membaca</dt><dd>Lapisan teks sertifikat, lalu tanggal dan nama dicocokkan dengan pola kalimatnya.</dd></div>
          <div><dt>pdf-lib menulis</dt><dd>Langsung ke PDF formulir resmi PENS. Pratinjau dan unduhan memakai berkas yang sama.</dd></div>
          <div><dt>Browser menyimpan</dt><dd>Isian di penyimpanan lokal, berkas bukti di IndexedDB. Cadangannya satu berkas.</dd></div>
          <div><dt>Yang tidak dibuat</dt><dd>Membaca sertifikat berupa foto, mengisi kolom Dosen Wali, dan mengirim pengajuan. Itu tetap tugasmu.</dd></div>
        </dl>
      </section>
      <Footer />
    </div>
  );
}
