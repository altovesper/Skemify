# Rencana desain Skemify: kertas rangkap

26 Des 2026. Berlaku untuk landing, logo, dan token warna aplikasi.

## Masalah tampilan lama

- Garis tebal, bayangan keras, kuning, krem, dan Bricolage Grotesque adalah gaya Jajanin. Tidak ada yang bercerita tentang formulir.
- Logonya maskot kertas tersenyum dengan kaca pembesar. Garisnya hilang di latar terang, tidak terbaca di 16 px, dan kaca pembesar menjanjikan pencarian, padahal kerja Skemify adalah mengisi.
- Aksi utama hanya tombol. Area jatuhkan sertifikat yang sebenarnya ada di bawah tiga bagian lain.
- Angka "0,02 per kegiatan" tidak ada di tabel nilai yang dipakai aplikasi. Nilai terkecilnya 0,05.

## Gagasan

Skemify melakukan satu hal: identitas ditulis sekali, lalu muncul di semua formulir. Benda yang sudah lama melakukan itu adalah **kertas rangkap berkarbon**: lembar putih di atas, lalu merah muda, kuning, hijau, biru. Tulis di lembar pertama, tembus ke semuanya.

Bentuk kerjanya mengikuti itu: **formulirnya sendiri yang diisi**. Tidak ada panel isian di kiri dan salinannya di kanan. Halaman pertama dan ruang kerja memakai komponen lembar yang sama (`FormSheet`).

| Lapisan | Wujud |
|---|---|
| Logo | Tiga lembar rangkap, satu huruf S yang menembus ketiganya |
| Halaman pertama | Kiri: tempat menaruh sertifikat dan sembilan jenis kegiatan. Kanan: formulir yang identitasnya sudah bisa diketik |
| Ruang kerja | Daftar formulir, lembar yang diisi, lalu bukti dan nilainya |
| Belum terisi | Baris kuning. Lembar jadi putih semua saat selesai |
| Data | Satu lembar kecil untuk satu formulir yang harus dibuat |
| Bagian halaman | Tiap bagian adalah lembar berikutnya, dipisah tepi perforasi |

## Token

| Nama | Hex | Peran |
|---|---|---|
| Karbon | `#1C1F4A` | Latar gelap, garis, teks utama |
| Tinta karbon | `#2E3AA8` | Isian yang tembus, tautan |
| Putih | `#FFFFFF` | Lembar 1 |
| Merah muda | `#F7C6D3` | Lembar 2 |
| Kuning | `#FFDD55` | Lembar 3 dan tombol utama |
| Hijau | `#BFE3CB` | Lembar 4 |
| Biru | `#BBD9F2` | Lembar 5 |
| Meja | `#C9D3F3` | Latar halaman pertama dan ruang kerja |
| Kolom kosong | `#FFEB9C` | Baris formulir yang belum terisi |

Huruf: **Archivo** (lebar 112%, tebal) untuk judul, karena serumpun dengan huruf tebal di kepala formulir. **Hanken Grotesk** untuk isi. Isian formulir memakai Hanken Grotesk tebal berwarna tinta karbon, supaya yang diketik langsung beda dari yang tercetak.

## Susunan

```
[ meja, layar pertama ]
  Judul, taruh sertifikat, jenis kegiatan  |  lembar formulir (bisa diketik)
[ merah muda ] Berapa formulir? pilih nilai, lembarnya bertambah
[ putih ]   Satu sertifikat, dari baris ke baris (bisa digeser)
[ hijau ]   Cara dibuat, yang sengaja tidak dibuat
[ karbon ]  Ajakan, kolom tautan, SCRIPTA

[ ruang kerja ]
  daftar formulir | lembar: Isi / Lihat PDF | bukti (merah muda)
  unduh semua     | tombol langkah berikut  | nilai (kuning), status (hijau)
```

Lebar lentur sampai 1680 px. Di ponsel, kolom ruang kerja menjadi empat tab bawah: Daftar, Isi, Bukti, PDF.

## Aturan mengisi

- Satu tombol selalu memegang langkah berikutnya: "Isi 2 yang kosong" membawa kursor ke baris kosong pertama, "Lampirkan bukti" bila tinggal bukti, "Unduh PDF" bila lengkap.
- Enter pindah ke baris berikutnya.
- Pilihan cepat hanya muncul selama barisnya kosong.
- Kolom kosong tidak diberi garis merah. Belum diisi bukan kesalahan.

## Kritik

1. **Warna bisa jadi pelangi.** Warna hanya muncul sebagai lembar kertas. Teks selalu karbon.
2. **Draf mesin cetak sebagai hero dibuang.** Mainannya menarik sekali lihat, tetapi mendorong formulirnya turun.
3. **Panel isian lama berupa kotak, chip, dan garis merah di sekitar pratinjau kecil.** Mata harus bolak-balik. Diganti satu lembar.
4. **Formulir tiruan bisa disangka dokumen resmi.** Lembar isian tidak memakai logo PENS. Yang resmi hanya PDF dari mesin aplikasi, di tab "Lihat PDF".
5. **Efek kertas mudah berlebihan.** Tanpa kerutan, selotip, atau rotasi acak.

## Aturan layar pertama

Pada 1440 x 900 dan 390 x 844, tempat menaruh sertifikat terlihat tanpa menggulir.
