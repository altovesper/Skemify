"""Story page for the Skemify logo."""

I, G, D, P, Y, B = "#12281C", "#2FC177", "#159A57", "#FFD0E0", "#FFD45E", "#CFE6FF"


def s(body, w=96, h=96, style=""):
    return f'<svg style="{style}" viewBox="0 0 {w} {h}" aria-hidden="true">{body}</svg>'


SHEETS = '<path d="M28 44H90V91H28Z" fill="#9CC9EE"/><path d="M12 24H84V62H12Z" fill="#F7A9BE"/><path d="M6 5H68V34H6Z" fill="#FFDD55"/><path d="M61 19.5H26V48H70V76.5H35" fill="none" stroke="#1C1F4A" stroke-width="12"/>'
PLAIN = f'<path d="M4 22c0-4 2-6 6-6h22l8 10h46c4 0 6 2 6 6v46H4z" fill="{D}"/><path d="M4 40h88v38c0 4-2 6-6 6H10c-4 0-6-2-6-6z" fill="{G}"/><path d="M34 62l10 10 19-21" fill="none" stroke="#fff" stroke-width="9"/>'
PILE = f'<path d="M22 8h60c4 0 6 2 6 6v14H22z" fill="#FF94BD"/><path d="M8 28h66v20H8z" fill="{Y}"/><path d="M22 48h66v20H22z" fill="{G}"/><path d="M8 68h66v14c0 4-2 6-6 6H8z" fill="#6CB2FF"/>'
CAP = f'<path d="M12 46h72v34c0 6-4 10-10 10H22c-6 0-10-4-10-10z" fill="{G}"/><path d="M48 6l44 20-44 20L4 26z" fill="{I}"/><path d="M48 26l32 8v20" fill="none" stroke="{Y}" stroke-width="4"/><path d="M75 52h10v12H75z" fill="{Y}"/>'

DIRECTIONS = [
    ("Tiga lembar rangkap", SHEETS, "Logo sebelumnya. Rapi, tetapi menggambarkan kertas karbon yang tidak lagi muncul di aplikasinya, dan sudut sikunya terasa kaku."),
    ("Map bercentang", PLAIN, "Langsung terbaca sebagai map. Sayangnya mirip ikon folder di komputer, dan tidak ada yang menyebut Skemify."),
    ("Tumpukan map", PILE, "Cocok dengan halaman Progres. Di 16 px tinggal empat garis warna, dan orang membacanya sebagai grafik."),
    ("Toga di atas map", CAP, "Menunjuk ke kelulusan. Toganya lebih besar daripada mapnya, jadi terbaca sebagai logo bimbingan belajar."),
]


def page(mark, stroke, s_path):
    dirs = "".join(f"<li>{s(d)}<h3>{n}</h3><p>{t}</p></li>" for n, d, t in DIRECTIONS)
    dirs += f"<li>{s(mark())}<h3>S di kertas dan map</h3><p>Dipilih. Huruf S baru utuh kalau sertifikatnya sudah masuk ke map.</p></li>"
    grid = "".join(f'<path d="M{i} 0V96M0 {i}H96" stroke="{I}" stroke-opacity="{.4 if i == 48 else .14}" stroke-width=".25"/>' for i in range(0, 97, 8))
    sizes = "".join(f'<figure>{s(mark(small=px <= 24), style=f"width:{px}px;height:{px}px")}<figcaption>{px} px</figcaption></figure>' for px in (96, 48, 32, 24, 16))
    parts = [
        ("Sertifikat", f'<path d="M18 10c0-4 2-6 6-6h48c4 0 6 2 6 6v50H18z" fill="{P}"/>', "Yang kamu punya. Satu berkas PDF atau foto dari setiap kegiatan."),
        ("Map", f'<path d="M4 56c0-5 3-7 7-7h74c4 0 7 2 7 7v28c0 5-3 8-8 8H12c-5 0-8-3-8-8z" fill="{G}"/>', "Tempat menaruhnya, sekaligus area taruh berkas di layar pertama."),
        ("Huruf S", stroke(s_path, I, 12), "Isian yang ditulis sekali. Goresannya mulai di sertifikat dan selesai di map."),
    ]
    parts = "".join(f"<li>{s(d)}<h3>{n}</h3><p>{t}</p></li>" for n, d, t in parts)
    rows = "".join(f'<tr><td><i style="background:{h}"></i> {n}</td><td>{h}</td><td>{r}</td></tr>' for n, h, r in [
        ("Tinta", I, "Huruf S, teks, tombol utama, footer"), ("Hijau map", G, "Map, tombol di latar gelap"), ("Hijau dalam", D, "Sisi belakang map"), ("Merah muda", P, "Sertifikat, dan latar halaman utama versi pucatnya")])
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cerita logo Skemify</title>
<link rel="icon" href="../../public/favicon.svg">
<style>
@font-face {{ font-family: Gabarito; src: url(../../node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2); font-weight: 400 900; }}
@font-face {{ font-family: Hanken; src: url(../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2); font-weight: 100 900; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font: 18px/1.6 Hanken, system-ui, sans-serif; color: {I}; background: #fff; }}
section {{ padding: clamp(56px, 7vw, 116px) max(clamp(20px, 5vw, 96px), calc(50vw - 840px)); }}
h1, h2, h3 {{ font-family: Gabarito, sans-serif; line-height: 1.06; letter-spacing: -.015em; text-wrap: balance; }}
h1 {{ font-size: clamp(40px, 5.6vw, 92px); font-weight: 800; }}
h2 {{ max-width: 20em; margin-bottom: 20px; font-size: clamp(30px, 3.4vw, 54px); font-weight: 800; }}
h3 {{ margin: 16px 0 4px; font-size: 23px; }}
p {{ max-width: 66ch; }} p + p {{ margin-top: 12px; }}
ul {{ list-style: none; }}
.pink {{ background: #FFE1EC; }} .green {{ background: #D5F3E1; }} .blue {{ background: {B}; }} .yellow {{ background: {Y}; }} .ink {{ background: {I}; color: #fff; }}
.two {{ display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(32px, 6vw, 110px); align-items: center; }}
.two > p {{ align-self: start; margin-top: 0; }}
.open {{ grid-template-columns: 1.5fr 1fr; }}
.row {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 36px 32px; margin-top: 34px; }}
.row svg {{ width: 150px; }} .row p {{ font-size: 16.5px; }}
.sizes {{ display: flex; flex-wrap: wrap; align-items: end; gap: 36px; margin-top: 34px; }} figcaption {{ margin-top: 8px; font-size: 15px; }}
.forms {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; margin-top: 30px; }}
.forms div {{ display: grid; min-height: 210px; place-items: center; padding: 28px; border-radius: 14px; }} .forms img {{ height: 66px; max-width: 100%; }}
table {{ width: 100%; border-collapse: collapse; }} td, th {{ padding: 13px 16px 13px 0; border-top: 1.5px solid currentColor; text-align: left; vertical-align: top; }}
i {{ display: inline-block; width: 44px; height: 26px; margin-right: 8px; border-radius: 4px; outline: 1px solid #ffffff66; vertical-align: middle; }}
@media (max-width: 760px) {{ .two {{ grid-template-columns: 1fr; }} .open svg {{ width: 210px; }} td, th {{ padding-right: 10px; }} }}
</style>
</head>
<body>
<section class="pink"><div class="two open"><h1>Huruf S yang ditulis di atas sertifikat dan map.</h1>{s(mark())}</div></section>

<section><h2>Namanya asing, jadi gambarnya harus menjelaskan</h2>
<div class="two"><p>SKEM hanya dikenal di PENS. Alat dokumen lain memakai kertas atau centang, sehingga orang masih menebak apakah mereka harus mengunggah, mencari, atau mengetik.</p>
<p>Logonya perlu menunjukkan satu gerakan: sertifikat masuk ke map, lalu isinya tertulis. Logo itu juga harus terbaca di tab browser, di latar terang, dan di latar gelap.</p></div></section>

<section class="green"><h2>Bahannya ada di tas setiap mahasiswa</h2>
<div class="two"><p><strong>Stopmap</strong>, map kertas berwarna yang dipakai untuk menyerahkan berkas di loket kampus. Warnanya membantu memisahkan urusan, dan labelnya memuat nama pemilik.</p>
<p><strong>Sertifikat</strong>, kertas yang menyembul dari map itu. <strong>Tulisan tangan</strong>, nama dan NRP yang selama ini ditulis berulang di setiap formulir.</p></div></section>

<section><h2>Tiga bagian, tiga tugas</h2><ul class="row">{parts}</ul></section>

<section style="background:#F1F6F3"><h2>Arah yang dicoba</h2><ul class="row">{dirs}</ul></section>

<section><h2>Mapnya bekerja di dalam aplikasi</h2>
<div class="two"><p>Map hijau di logo sama dengan area taruh berkas di layar pertama. Sertifikat menyembul di atasnya, dan identitas ditulis di labelnya.</p>
<p>Setiap kegiatan menjadi map dengan warna kategorinya. Di halaman Progres map itu ditumpuk, dan tebalnya sama dengan nilai SKEM.</p></div></section>

<section class="blue"><div class="two">{s(mark() + grid)}<div><h2>Konstruksi</h2>
<p>Kisi 96 satuan dengan jarak 8. Map selebar 88, sertifikat 60, dan huruf S 47 sudah termasuk tebal garisnya. Garis S setebal 12.</p>
<p>Huruf S selalu berada di atas kertas atau map, sehingga tetap utuh di latar gelap. Tepi map jatuh di 49, satu satuan di bawah tengah, supaya lengkung tengah S melewatinya.</p>
<p>Untuk 24 px ke bawah ada gambar terpisah: sisi belakang map dibuang, garis S menjadi 15, dan ruang tepinya dipangkas.</p></div></div></section>

<section><h2>Bentuk dan ukuran</h2>
<div class="forms"><div style="background:#F1F6F3"><img src="lockup.svg" alt="Lockup di latar terang"></div><div style="background:{I}"><img src="lockup-dark.svg" alt="Lockup di latar gelap"></div><div style="background:{Y}"><img src="mark-mono.svg" alt="Satu warna"></div><div style="background:{D}"><img src="mark-mono-white.svg" alt="Satu warna putih"></div><div style="background:#FFE1EC"><img src="icon.svg" alt="Ikon aplikasi" style="height:120px;border-radius:26px"></div></div>
<div class="sizes">{sizes}</div></section>

<section class="ink"><h2>Warna dan huruf</h2>
<div class="two"><table><tr><th>Nama</th><th>Hex</th><th>Peran</th></tr>{rows}</table>
<div><p style="font:800 clamp(30px,3vw,48px)/1.1 Gabarito">Sertifikat masuk, formulir SKEM jadi.</p><p style="margin-top:16px">Nama dan judul memakai Gabarito 800. Isi memakai Hanken Grotesk. Kalam hanya untuk identitas yang ditulis di label map.</p></div></div></section>

<section><h2>Aturan</h2>
<table><tr><td>Ruang kosong</td><td>Seperempat tinggi tanda di semua sisi</td></tr>
<tr><td>Ukuran minimum</td><td>Tanda 16 px dengan versi kecil, lockup setinggi 24 px</td></tr>
<tr><td>Latar</td><td>Putih, tinta, atau warna pucat. Di atas hijau atau foto, pakai versi satu warna</td></tr>
<tr><td>Yang dihindari</td><td>Mengganti warna map, memberi bayangan atau garis tepi, memisahkan S dari mapnya, menaruh logo PENS di lockup yang sama</td></tr></table></section>
</body>
</html>
"""
