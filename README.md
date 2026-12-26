<div align="center">

<img src="docs/logo.png" alt="Logo Skemify" width="120" />

# Skemify

**Sertifikat masuk, formulir jadi.**

Pengisi formulir SKEM PENS: isi identitas sekali, ekspor sebanyak yang kamu butuh.<br />
Proyek [SCRIPTA Team](https://scripta.web.id).

[**Buka Skemify → skem.scripta.web.id**](https://skem.scripta.web.id)

![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tanpa backend](https://img.shields.io/badge/backend-tidak%20ada-2c9a55)
![Lisensi](https://img.shields.io/badge/lisensi-MIT-ffc000)

</div>

![Skemify di web dan di ponsel](docs/readme/hero.jpg)

| | |
|---|---|
| **Masalah** | Mahasiswa PENS harus mengisi belasan sampai puluhan formulir SKEM yang isinya hampir sama, satu per satu. |
| **Untuk siapa** | Mahasiswa PENS yang mengumpulkan 3,0 SKEM untuk syarat lulus, dan Dosen Wali yang memeriksanya. |
| **Yang kami bawakan** | Identitas diisi sekali, sertifikat dijatuhkan sekaligus, formulir resmi keluar sebagai PDF siap tanda tangan. |
| **Teknologi** | React 19, TypeScript, Vite, Tailwind CSS 4, pdf-lib, pdf.js, IndexedDB. Tanpa server. |

## Masalah yang dihadapi

Mahasiswa PENS wajib mengumpulkan minimal **3,0 SKEM** untuk lulus. Satu kegiatan sering hanya bernilai 0,05 sampai 0,1, jadi formulir yang harus diisi ada belasan sampai puluhan. Setiap formulir berisi data yang hampir sama, harus dilampiri sertifikat, lalu dicetak untuk ditandatangani Dosen Wali. Mengetik ulang semuanya satu per satu adalah bagian paling melelahkan.

Skemify menghapus pekerjaan berulang itu.

## Untuk siapa

| Pengguna | Kebutuhan |
|---|---|
| **Mahasiswa PENS** | Mengubah tumpukan sertifikat menjadi formulir resmi tanpa mengetik ulang, sambil tahu sudah berapa SKEM yang terkumpul |
| **Dosen Wali** | Menerima satu PDF per kegiatan yang rapi dan seragam, lengkap dengan lampiran bukti |

## Yang kami bawakan

1. **Isi identitas sekali.** Nama, NRP, prodi, departemen, dan Dosen Wali tersimpan dan masuk ke semua formulir.
2. **Jatuhkan sertifikat sekaligus.** Satu berkas menjadi satu formulir. Nama kegiatan, tanggal, penyelenggara, dan lokasi diisi dari nama berkas dan teks di dalam PDF.
3. **Periksa di lembarnya.** Kamu mengetik langsung di formulir dengan susunan resmi. Tab Lihat PDF memakai mesin yang sama dengan hasil unduhan, jadi apa yang kamu lihat adalah yang tercetak.
4. **Ekspor.** ZIP berisi satu PDF per kegiatan, sehingga dosen wali bisa memeriksa dan menyetujui satu per satu dan setiap berkas bisa diunggah ke sistem pengajuan. PDF gabungan tetap tersedia untuk dicetak dan ditandatangani sekali jalan.

| Masalah | Jawaban di Skemify |
|---|---|
| Data yang sama diketik berulang | **Profil sekali isi** yang masuk ke semua formulir |
| Satu sertifikat, satu formulir manual | **Batch**: banyak sertifikat sekaligus menjadi banyak formulir, isian ditebak dari teks PDF |
| Bingung nilai kredit tiap kegiatan | **Hitung nilai Komponen 3** dari tabel Lampiran 2 pedoman, plus halaman Info Nilai |
| Tidak tahu sudah sejauh mana | **Progres SKEM** per komponen menuju 3,0 dan status tiap pengajuan |
| Format formulir harus resmi | Isian ditimpa langsung di **PDF Formulir Kegiatan SKEM PENS**, bukan digambar ulang |
| Takut data pribadi bocor | **Tanpa backend**: semua data tersimpan di browser sendiri |

## Fitur

| | |
|---|---|
| **Profil sekali isi** | Identitas dan Dosen Wali dipakai otomatis di semua formulir. |
| **Tanda tangan** | Gambar langsung di layar (mouse, jari, atau pena) atau unggah foto tanda tangan. Latar kertas dihapus otomatis, hasilnya transparan di atas nama pada bagian IV. |
| **Isi dari sertifikat** | Membaca lapisan teks PDF dan nama berkas untuk tanggal (termasuk rentang seperti `12-14 Mei 2026`), penyelenggara, platform, dan judul. Klik saran untuk mengisi kolom. |
| **Batch** | Banyak sertifikat sekaligus menjadi banyak formulir. Edit massal untuk menyeragamkan penyelenggara, lokasi, atau status. |
| **Katalog kegiatan** | PKKMB, OPP, LKMM, dan Mentoring Keagamaan sudah membawa nama dan nilai kredit. |
| **Hitung nilai Komponen 3** | Pilih jenis kegiatan, tingkat, dan peran atau prestasi, nilai kredit terisi dari tabel Lampiran 2 pedoman (Internasional hingga 1,5). Dari sertifikat, tingkat dan peran ikut ditebak. |
| **Formulir resmi** | Isian ditimpa langsung di PDF Formulir Kegiatan SKEM PENS (FM.MHS.PENGAJUANSKEM.2026, revisi 1), bukan hasil menggambar ulang. |
| **Lampiran otomatis** | Sertifikat PDF atau gambar masuk ke halaman Lampiran Bukti Kegiatan, ukurannya disesuaikan. |
| **Isi di lembarnya** | Susunannya sama dengan formulir resmi. Baris yang belum terisi berwarna kuning, dan satu tombol membawa kursor ke sana. |
| **Saran isian** | Penyelenggara, lokasi, dan jenis lampiran yang pernah dipakai muncul sebagai saran. |
| **Progres SKEM** | Nilai disetujui dan menunggu, per komponen, menuju 3,0. |
| **Batas 1 tahun** | Peringatan untuk kegiatan yang mendekati atau melewati batas pengajuan. Kegiatan sebelum 2 Juni 2026 dibebaskan sesuai ketentuan peralihan. |
| **Status pengajuan** | Draf, Dicetak, Sudah TTD, Diajukan, Disetujui, Ditolak. |
| **Info Nilai SKEM** | Tabel nilai lengkap per bidang dengan penyaring tingkat, sorotan kegiatan bernilai tinggi, simulasi berapa kegiatan yang dibutuhkan, definisi tingkat, alur, ketentuan, kesalahan umum, dan tanya jawab. |
| **Cadangan** | Ekspor dan pulihkan semua data sebagai satu berkas JSON. |

### Yang tidak dilakukan

- Tidak memakai OCR. Hanya teks yang sudah ada di dalam PDF yang dibaca. Sertifikat berupa gambar tetap bisa dilampirkan, isiannya diketik manual.
- Tidak mengirim data ke server mana pun. Semuanya berjalan di browser.
- Tidak mengisi kolom Verifikasi (tanggal, keputusan, tanda tangan). Itu hak Dosen Wali.

## Tampilan

### Web

<table>
  <tr>
    <td width="50%"><img src="docs/readme/web-formulir.jpg" alt="Ruang kerja Skemify dengan lembar formulir yang diisi" /></td>
    <td width="50%"><img src="docs/readme/web-info-nilai.jpg" alt="Info Nilai SKEM" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Isi langsung di lembar formulirnya, kolom kosong berwarna kuning</sub></td>
    <td align="center"><sub>Info Nilai: berapa nilai tiap kegiatan dan apa yang wajib</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/web-progres.jpg" alt="Progres SKEM" /></td>
    <td width="50%"><img src="docs/readme/web-beranda.jpg" alt="Beranda Skemify" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Progres per komponen dan status pengajuan</sub></td>
    <td align="center"><sub>Halaman pertama: taruh sertifikat atau langsung ketik</sub></td>
  </tr>
</table>

### Ponsel

<table>
  <tr>
    <td width="33%"><img src="docs/readme/mobile-beranda.png" alt="Beranda di ponsel" /></td>
    <td width="33%"><img src="docs/readme/mobile-info-nilai.png" alt="Info Nilai di ponsel" /></td>
    <td width="33%"><img src="docs/readme/mobile-progres.png" alt="Progres di ponsel" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Beranda</sub></td>
    <td align="center"><sub>Info Nilai</sub></td>
    <td align="center"><sub>Progres</sub></td>
  </tr>
</table>

## Teknologi

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Aplikasi | React 19, TypeScript strict, Vite | Situs statis, bisa di-hosting di mana saja |
| Gaya | Tailwind CSS 4 | Keluarga visual SCRIPTA |
| PDF | [pdf-lib](https://pdf-lib.js.org/) untuk mengisi, [pdf.js](https://mozilla.github.io/pdf.js/) untuk pratinjau dan membaca teks | Pratinjau dan hasil unduhan memakai mesin yang sama |
| Berkas | `fflate` untuk ZIP, `idb-keyval` untuk IndexedDB | Bukti kegiatan tidak pernah meninggalkan browser |
| State | Store ringan berbasis `useSyncExternalStore` | Tanpa pustaka state tambahan |
| Uji | Vitest untuk logika domain | Katalog SKEM, tanggal, dan pembaca sertifikat ber-tes |

## Privasi

Tidak ada backend dan tidak ada akun. Profil dan daftar kegiatan disimpan di `localStorage`, berkas bukti di IndexedDB, keduanya pada browser yang kamu pakai. Menghapus data browser berarti menghapus data Skemify, jadi gunakan menu **Data > Cadangkan** secara berkala.

## Menjalankan secara lokal

Butuh Node.js 20 atau lebih baru.

```bash
git clone https://github.com/altovesper/Skemify.git
cd Skemify
npm install
npm run dev
```

Perintah lain:

```bash
npm run build       # build produksi ke dist/
npm run preview     # coba hasil build
npm run typecheck   # pengecekan tipe
npm test            # tes unit
```

## Deployment

Versi live disajikan dari server SCRIPTA di <https://skem.scripta.web.id>. Cara lain di bawah ini tetap bisa dipakai.

Skemify murni statis, jadi cukup diunggah ke hosting statis mana pun.

**GitHub Pages (sudah disiapkan)**

1. Di repositori: Settings, Pages, Source: **GitHub Actions**.
2. Push ke `main`. Workflow `.github/workflows/deploy.yml` menjalankan typecheck, tes, build, lalu publish.
3. Situs aktif di `https://<username>.github.io/Skemify/`.

Aset memakai jalur relatif (`base: './'`), jadi berjalan di subfolder maupun domain sendiri tanpa konfigurasi tambahan.

**Hosting lain (Netlify, Vercel, Cloudflare Pages, dll.)**

Build command `npm run build`, publish directory `dist`.

## Struktur proyek

```
src/
  domain/      Logika murni tanpa I/O: tipe data, katalog SKEM, tanggal,
               pembaca teks sertifikat, penghitung progres. Semua ber-tes.
  services/    Berkas, IndexedDB, pengisi PDF, ekspor, cadangan, pdf.js.
  state/       Store ringan berbasis useSyncExternalStore, plus perintah.
  hooks/       Pembangun PDF berkala dan penangkap drag-and-drop.
  components/  ui, layout, home, editor, preview, progress, guide.
public/
  templates/   PDF formulir resmi yang menjadi dasar ekspor.
```

Pengisi PDF (`src/services/pdfFill.ts`) memakai koordinat yang diukur dari formulir resmi. Jika PENS merilis revisi formulir, ganti `public/templates/formulir-skem.pdf` lalu sesuaikan konstanta `L` di berkas itu.

## Sumber aturan

Nilai kredit dan ketentuan mengacu pada **Pedoman Pelaksanaan SKEM PENS** (Keputusan Direktur PENS No. 109/DST/PL14/KM.04/VI/2026, 2 Juni 2026) beserta materi Sosialisasi SKEM PENS 2026. Tabel nilai ada di `src/domain/nilai.ts`; jika pedoman direvisi, perbarui berkas itu. Tabel yang dipakai adalah untuk program reguler. Rujukan resmi:

- Pedoman: <https://pens.id/skem-pedoman>
- Sistem Pengajuan: <https://pens.id/skem-daftar>
- Sistem Monitoring: <https://pens.id/skem-monitor>

Skemify adalah alat bantu pribadi dan tidak berafiliasi dengan PENS. Angka progres di dalamnya hanya perkiraan dari data yang kamu isi, nilai resmi tetap yang tampil di Sistem Monitoring. Kamu bertanggung jawab atas kebenaran data dan dokumen yang diajukan.

## Dibuat oleh

<a href="https://scripta.web.id"><img src="docs/readme/scripta-logo.png" alt="SCRIPTA Team" width="44" align="left" /></a>

Skemify adalah proyek **SCRIPTA Team**. Punya ide project sejenis atau butuh website dan tools untuk kampus, organisasi, atau bisnis?<br />
[scripta.web.id](https://scripta.web.id) · works.scripta@gmail.com

## Lisensi

[MIT](LICENSE)
