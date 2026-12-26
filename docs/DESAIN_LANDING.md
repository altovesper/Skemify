# Rencana desain Skemify: map kegiatan

26 Des 2026. Menggantikan desain kertas rangkap. Berlaku untuk halaman utama, ruang kerja, Progres, Info Nilai, dan logo.

## Kenapa diganti

- Halaman mengisi berupa tabel formulir yang diketik langsung. Kotaknya kecil, dan orang tidak yakin mana yang bisa diklik.
- Kertas karbon bercerita tentang menyalin. Yang dilakukan pengguna adalah mengumpulkan sertifikat sampai cukup untuk lulus.
- Warna pucat, garis tabel, dan sudut siku membuat semua halaman terlihat sama.

## Yang dipelajari dari luar

Dilihat 26 Des 2026.

| Situs | Layar pertamanya | Yang diambil |
|---|---|---|
| Smallpdf | Satu area taruh berkas berwarna penuh | Area taruh adalah hero |
| TinyPNG | Kotak taruh di atas gambar dengan maskot | Karakter datang dari ilustrasi |
| Squoosh | Bentuk merah muda besar, plus berkas contoh | Contoh untuk yang belum punya berkas |
| Fillout, Tally | Bidang isian langsung ada di hero | Mengetik sebelum menggulir |
| Dropbox Sign | Judul di kiri, dokumen asli di kanan | Dokumen asli sebagai gambar |
| Wise | Judul tebal, satu warna kuat | Huruf besar, bidang datar |
| iLovePDF | Petak daftar alat | Tidak diambil: Skemify satu alat |

Sistem kredit kegiatan kampus lain (UIN Gusdur, UII, FILKOM UB, UMN, Itenas) memakai urutan unggah, periksa, rekap, cetak. Panduannya berupa tabel nilai yang panjang. Karena itu Info Nilai dimulai dari pencarian.

## Gagasan

Mahasiswa menyerahkan berkas di loket kampus memakai **stopmap** berwarna. Skemify adalah mapnya.

| Lapisan | Wujud |
|---|---|
| Logo | Sertifikat dan map yang bertemu membentuk huruf S |
| Layar pertama | Map hijau besar. Sertifikat masuk dari atas, identitas ditulis di labelnya |
| Kegiatan | Satu map per kegiatan, warnanya menurut kategori, isinya benda dari kegiatan itu |
| Progres | Tumpukan map di samping penggaris. Tebal map sama dengan nilainya, toga ada di garis 3,0 |
| Navigasi | Tab map yang menyatu dengan latar halamannya |
| Ruang kerja | Kepala dan latarnya mengikuti warna map kegiatan yang dibuka |

## Token

| Nama | Hex | Peran |
|---|---|---|
| Tinta | `#12281C` | Teks, tombol utama, footer |
| Hijau map | `#2FC177` | Area taruh berkas, Mentoring |
| Merah muda | `#FFE1EC` | Latar halaman utama |
| Hijau muda | `#D5F3E1` | Latar Progres |
| Biru muda | `#CFE6FF` | Latar Info Nilai |
| Kuning | `#FFD45E` | Bagian pembacaan sertifikat |
| Tinta pena | `#1D3FA8` | Identitas di label map |

Warna kategori ada di `src/domain/rupa.ts`: biru untuk kegiatan wajib, hijau Mentoring, kuning organisasi, merah muda seminar dan lomba, oranye minat dan bakat, ungu muda lainnya.

Huruf: **Gabarito** untuk judul dan angka, **Hanken Grotesk** untuk isi, **Kalam** hanya untuk identitas di label map.

## Susunan

```
[ merah muda ] judul + map: taruh sertifikat | label identitas
               sembilan map kegiatan
[ putih ]      Lulus butuh setumpuk formulir: pilih kegiatan, tumpukan berubah
[ kuning ]     Sertifikat dan formulirnya, baris yang sama berwarna sama
[ putih ]      Empat langkah
[ hijau muda ] Cara kerjanya, dan yang tidak dibuat
[ tinta ]      Ajakan, tautan, SCRIPTA

[ ruang kerja ] daftar map | isian | PDF resmi yang ikut berubah
```

Lebar isi sampai 1680 px. Di bawah 1240 px PDF dibuka lewat tombol. Di bawah 760 px ruang kerja menjadi tiga tab bawah: Daftar, Isi, PDF.

## Aturan

- Bidang datar tanpa garis tepi dan tanpa bayangan.
- Kolom kosong berlatar kuning, bukan merah. Belum diisi bukan kesalahan.
- Satu tombol memegang langkah berikutnya: "Isi 2 yang kosong", lalu "Unduh PDF".
- Map bergaris miring berarti nilainya belum disetujui.
- Satu gerak saat halaman dibuka: sertifikat naik dari map. Mati bila pengguna memilih gerak minimal.
- Daftar dibagi lima baris per halaman.
- Pada 1440 x 900 dan 390 x 844, tombol pilih sertifikat terlihat tanpa menggulir.

## Kritik

1. **Map mirip ikon folder komputer.** Setiap map diberi isi yang berbeda, dan map utamanya punya label yang bisa ditulisi.
2. **Banyak warna bisa ramai.** Warna selalu menunjuk kategori atau halaman. Teks dan tombol utama tetap tinta.
3. **Huruf tulisan tangan sulit dibaca di isian panjang.** Hanya dipakai untuk identitas, dan isian formulir memakai huruf biasa.
4. **Contoh sertifikat bisa disangka asli.** Nama kegiatan dan penyelenggaranya karangan, dan footer menyebutkannya.
