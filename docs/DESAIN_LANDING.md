# Rencana desain Skemify: kertas rangkap

26 Des 2026. Berlaku untuk landing, logo, dan token warna aplikasi.

## Masalah tampilan lama

- Garis tebal, bayangan keras, kuning, krem, dan Bricolage Grotesque adalah gaya Jajanin. Tidak ada yang bercerita tentang formulir.
- Logonya maskot kertas tersenyum dengan kaca pembesar. Garisnya hilang di latar terang, tidak terbaca di 16 px, dan kaca pembesar menjanjikan pencarian, padahal kerja Skemify adalah mengisi.
- Aksi utama hanya tombol. Area jatuhkan sertifikat yang sebenarnya ada di bawah tiga bagian lain.
- Angka "0,02 per kegiatan" tidak ada di tabel nilai yang dipakai aplikasi. Nilai terkecilnya 0,05.

## Gagasan

Skemify melakukan satu hal: identitas ditulis sekali, lalu muncul di semua formulir. Benda yang sudah lama melakukan itu adalah **kertas rangkap berkarbon**: lembar putih di atas, lalu merah muda, kuning, hijau, biru. Tulis di lembar pertama, tembus ke semuanya.

| Lapisan | Wujud |
|---|---|
| Logo | Tiga lembar rangkap, satu huruf S yang menembus ketiganya |
| Hero | Lembar karbon sebagai latar. Nama yang diketik di lembar putih muncul di lembar di bawahnya, dan benar-benar tersimpan sebagai profil |
| Data | Satu lembar kecil untuk satu formulir yang harus dibuat |
| Bagian halaman | Tiap bagian adalah lembar berikutnya, dipisah tepi perforasi |
| Panel | Kotak formulir resmi: label, titik dua, isian |
| Gerak | Tekanan tulisan yang tembus dari lembar ke lembar |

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

Huruf: **Archivo** (lebar 112%, tebal) untuk judul, karena serumpun dengan huruf tebal di kepala formulir. **Hanken Grotesk** untuk isi. **Courier Prime** hanya untuk isian yang tembus, seperti ketikan mesin tik di atas karbon.

## Susunan

```
[ karbon, layar pertama ]
  Judul            |  lembar putih: Nama, NRP (bisa diketik)
  Jatuhkan sertif. |    lembar merah muda
  Coba 3 contoh    |      lembar kuning ... ikut terisi
[ putih ]   Mulai dari jenis kegiatan (9 tombol, langsung membuka formulir)
[ merah muda ] Berapa formulir? pilih nilai, lembarnya bertambah
[ putih ]   Satu sertifikat, dari baris ke baris (bisa digeser)
[ kuning ]  Yang berulang : yang menggantikannya
[ hijau ]   Cara dibuat, yang sengaja tidak dibuat
[ karbon ]  Ajakan, kolom tautan, SCRIPTA
```

Teks rata kiri di satu garis tepi. Lebar lentur sampai 1680 px.

## Kritik sebelum membangun

1. **Lima warna bisa jadi pelangi.** Warna hanya boleh muncul sebagai lembar kertas, tidak pernah sebagai hiasan atau warna ikon. Teks selalu karbon.
2. **Draf pertama memberi angka I sampai IV di tiap bagian** meniru formulir. Dibuang: bagian landing bukan urutan.
3. **Hero berisi demo saja** akan mengulang kesalahan lama. Diubah: kolom nama di hero adalah kolom profil sungguhan, dan area jatuhkan sertifikat ada di layar pertama.
4. **Formulir tiruan bisa disangka dokumen resmi.** Di landing tidak ada logo PENS. Formulir resmi hanya muncul dari mesin PDF di aplikasi.
5. **Efek kertas mudah berlebihan.** Tanpa kerutan, tanpa selotip, tanpa rotasi acak. Hanya perforasi dan geseran lembar.

## Aturan layar pertama

Pada 1440 x 900 dan 390 x 844, tombol pilih sertifikat terlihat tanpa menggulir.
