"""Story page for the Skemify logo."""

C, Y, P, B = "#1C1F4A", "#FFDD55", "#F7A9BE", "#9CC9EE"


def s(body, w=96, h=96, cls=""):
    return f'<svg class="{cls}" viewBox="0 0 {w} {h}" aria-hidden="true">{body}</svg>'


OLD = '<path d="M20 10H62L74 22V74Q56 88 20 84Z" fill="#fff" stroke="#c6cbd6" stroke-width="1.5"/><circle cx="38" cy="38" r="3.4" fill="#1f3864"/><circle cx="56" cy="37" r="3.4" fill="#1f3864"/><path d="M37 49Q48 57 59 48" fill="none" stroke="#1f3864" stroke-width="2.4"/><circle cx="22" cy="76" r="9" fill="#eef3f8" stroke="#a9bccd" stroke-width="4"/><path d="M15 83L8 92" stroke="#a9bccd" stroke-width="5"/><path d="M58 70L84 62V74L62 80Z" fill="#9CC9EE"/>'
BAND = f'<path d="M14 8H82V88H14Z" fill="{B}"/><path d="M14 8H82V62H14Z" fill="{P}"/><path d="M14 8H82V35H14Z" fill="{Y}"/><path d="M66 23H31V48H65V73H30" fill="none" stroke="{C}" stroke-width="12"/>'
FOLD = f'<path d="M20 14H78L70 38H12Z" fill="{Y}"/><path d="M12 38H70L84 58H26Z" fill="{P}"/><path d="M26 58H84L76 82H18Z" fill="{B}"/><path d="M30 26H60M32 48H64M38 70H66" stroke="{C}" stroke-width="4"/>'
TORN = f'<path d="M14 8H82V88H14Z" fill="{B}"/><path d="M14 8H82V52L46 88H14Z" fill="{P}"/><path d="M14 8H82V22L16 88H14Z" fill="{Y}"/><path d="M66 24H32V48H64V72H30" fill="none" stroke="{C}" stroke-width="12"/>'

DIRECTIONS = [
    ("Maskot kertas", OLD, "Logo lama. Ramah, tetapi garisnya hilang di latar terang, dan kaca pembesar bercerita tentang mencari, bukan mengisi."),
    ("Satu halaman, tiga pita", BAND, "S terbaca jelas. Sayangnya terlihat seperti bendera, karena lembarnya tidak punya tepi sendiri."),
    ("Kertas bersambung", FOLD, "Lipatannya membentuk S dari samping. Terlalu dekat dengan logo pita yang sudah banyak, dan hurufnya hilang di 16 px."),
    ("Sobekan miring", TORN, "Menjelaskan lapisan dengan baik, tetapi potongan diagonal memecah huruf S menjadi bentuk yang ramai."),
]


def page(mark):
    dirs = "".join(f"<li>{s(d)}<h3>{n}</h3><p>{t}</p></li>" for n, d, t in DIRECTIONS)
    dirs += f"<li class='pick'>{s(mark())}<h3>Tiga lembar bertangga</h3><p>Dipilih. Tiap lembar punya tepi, dan S harus melewati ketiganya supaya utuh.</p></li>"
    grid = "".join(f'<path d="M{i} 0V96M0 {i}H96" stroke="#1C1F4A" stroke-opacity="{.35 if i == 48 else .13}" stroke-width=".25"/>' for i in range(0, 97, 8))
    sizes = "".join(f'<figure>{s(mark(small=px <= 24))}<figcaption>{px} px</figcaption></figure>'.replace("<svg ", f'<svg style="width:{px}px;height:{px}px" ') for px in (96, 48, 32, 24, 16))
    parts = [
        ("Lembar kuning", f'<path d="M6 5H68V34H6Z" fill="{Y}"/><path d="M61 19.5H26V34" fill="none" stroke="{C}" stroke-width="12"/>', "Tempat kamu menulis. Di aplikasi ini profil: nama, NRP, prodi, departemen, dan Dosen Wali."),
        ("Lembar merah muda", f'<path d="M12 34H68V24H84V62H12Z" fill="{P}"/><path d="M26 34V48H70V62" fill="none" stroke="{C}" stroke-width="12"/>', "Formulir berikutnya. Tulisan yang sama muncul tanpa ditulis lagi."),
        ("Lembar biru", f'<path d="M28 62H84V44H90V91H28Z" fill="{B}"/><path d="M70 62V76.5H35" fill="none" stroke="{C}" stroke-width="12"/>', "Formulir terakhir dari tumpukan. Jumlahnya boleh tiga, boleh tiga puluh."),
    ]
    parts = "".join(f"<li>{s(d)}<div><h3>{n}</h3><p>{t}</p></div></li>" for n, d, t in parts)
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cerita logo Skemify</title>
<link rel="icon" href="../../public/favicon.svg">
<style>
@font-face {{ font-family: Archivo; src: url(../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2); font-weight: 100 900; font-stretch: 62% 125%; }}
@font-face {{ font-family: Hanken; src: url(../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2); font-weight: 100 900; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font: 17px/1.6 Hanken, system-ui, sans-serif; color: {C}; background: #fff; }}
section {{ --next: #fff; position: relative; padding: clamp(56px, 8vw, 120px) max(clamp(20px, 5vw, 96px), calc(50vw - 840px)); }}
section::after {{ content: ""; position: absolute; inset: auto 0 0; max-width: none; height: 7px; background: radial-gradient(circle at 8px 7px, var(--next) 4.5px, transparent 5px) 0 0 / 16px 7px repeat-x; }}
section:last-of-type::after {{ display: none; }}
h1, h2, h3 {{ font-family: Archivo, sans-serif; font-stretch: 108%; line-height: 1.08; letter-spacing: -.015em; text-wrap: balance; }}
h1 {{ font-size: clamp(36px, 5vw, 80px); font-weight: 800; max-width: 17ch; }}
h2 {{ font-size: clamp(28px, 3vw, 46px); font-weight: 800; max-width: 22ch; margin-bottom: 20px; }}
h3 {{ font-size: 19px; font-weight: 750; margin: 14px 0 6px; }}
p {{ max-width: 66ch; }} p + p {{ margin-top: 12px; }}
ul {{ list-style: none; }}
.carbon {{ background: {C}; color: #fff; --next: #fff; }}
.pink {{ background: #F9D3DD; }} .yellow {{ background: #FFE98F; }} .blue {{ background: #D3E7F7; }}
.open {{ display: grid; grid-template-columns: 1fr minmax(220px, 420px); gap: 48px; align-items: center; }}
.dirs {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 40px 32px; margin-top: 36px; }}
.dirs svg {{ width: 132px; }} .dirs p {{ font-size: 15.5px; }}
.parts {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; }}
.parts li {{ display: flex; gap: 20px; }} .parts svg {{ width: 110px; flex: none; }} .parts h3 {{ margin-top: 0; }}
.build {{ display: grid; grid-template-columns: minmax(260px, 520px) 1fr; gap: clamp(32px, 6vw, 96px); align-items: center; }}
.sizes {{ display: flex; flex-wrap: wrap; align-items: end; gap: 32px; margin: 28px 0; }} figcaption {{ font-size: 14px; margin-top: 8px; }}
.forms {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }}
.forms div {{ min-height: 190px; display: grid; place-items: center; padding: 28px; }} .forms img {{ height: 72px; max-width: 100%; }}
table {{ border-collapse: collapse; width: 100%; max-width: 900px; margin: 0; }} td, th {{ border: 1px solid {C}; padding: 10px 14px; text-align: left; vertical-align: top; }}
i {{ display: inline-block; width: 40px; height: 22px; border: 1px solid {C}; vertical-align: middle; }}
@media (max-width: 760px) {{ .open, .build {{ grid-template-columns: 1fr; }} .open svg {{ width: 200px; }} }}
</style>
</head>
<body>
<section class="carbon"><div class="open"><div><h1>Tiga lembar formulir dan satu huruf S yang menembus ketiganya.</h1></div>{s(mark())}</div></section>

<section style="--next:#F9D3DD"><h2>Orang ragu karena tidak tahu alat ini mengerjakan apa</h2>
<div><p>Kata "SKEM" hanya dikenal di PENS, dan alat pembuat dokumen biasanya memakai gambar kertas atau centang. Mahasiswa yang melihatnya masih harus menebak: ini tempat mengunggah, mencari, atau mengisi?</p>
<p>Logonya harus menunjukkan satu hal yang dikerjakan Skemify, yaitu identitas ditulis sekali lalu masuk ke semua formulir. Logonya juga harus terbaca di tab browser dan di latar gelap maupun terang.</p></div></section>

<section class="pink" style="--next:#fff"><h2>Bahannya kertas rangkap</h2>
<div><p><strong>Kertas rangkap berkarbon</strong> dipakai di nota dan formulir berlapis. Tulisan di lembar pertama tembus ke lembar di bawahnya. Warna lembarnya berbeda supaya mudah dipisah.</p>
<p><strong>Tabel formulir SKEM</strong> memberi bentuk hurufnya: batang lurus, sudut siku, tebal yang sama dengan garis kotak.</p></div></section>

<section style="--next:#FFE98F"><h2>Setiap lembar punya tugas</h2><ul class="parts">{parts}</ul></section>

<section class="yellow" style="--next:#fff"><h2>Arah yang dicoba</h2><ul class="dirs">{dirs}</ul></section>

<section style="--next:#D3E7F7"><h2>Bentuknya bekerja di dalam produk</h2>
<div><p>Lembar bertangga yang sama muncul di layar pertama. Nama yang diketik di lembar putih langsung tembus ke lembar berwarna di bawahnya, dan tersimpan sebagai profil.</p>
<p>Setiap bagian halaman depan adalah lembar berikutnya, dipisah tepi perforasi. Hitungan formulir digambar dengan lembar kecil, satu untuk setiap formulir.</p></div></section>

<section class="blue" style="--next:#fff"><div class="build">{s(mark() + grid)}<div><h2>Konstruksi</h2>
<p>Kisi 96 satuan dengan jarak 8. Lembar atas dan bawah selebar 62, lembar tengah 72 supaya huruf S selalu berada di atas kertas. Karena itu S tetap utuh di latar gelap. Batangnya setebal 12, dan setiap batang berada di satu lembar.</p>
<p>Seluruh tanda simetris putar terhadap titik tengah, jadi tidak perlu digeser secara optik ketika ditaruh di tengah ikon.</p>
<p>Untuk 24 px ke bawah ada gambar terpisah: batangnya 15, lembarnya lebih besar, dan ruang tepinya dipangkas.</p></div></div></section>

<section style="--next:{C}"><h2>Bentuk dan ukuran</h2>
<div class="forms"><div style="border:1px solid #d5d8e6"><img src="lockup.svg" alt="Lockup di latar terang"></div><div style="background:{C}"><img src="lockup-dark.svg" alt="Lockup di latar gelap"></div><div style="background:#F9D3DD"><img src="mark-mono.svg" alt="Satu warna"></div><div style="background:#D3E7F7"><img src="icon.svg" alt="Ikon aplikasi" style="height:120px"></div></div>
<div class="sizes">{sizes}</div></section>

<section class="carbon"><h2>Warna dan huruf</h2>
<table style="background:#fff;color:{C}"><tr><th>Nama</th><th>Hex</th><th>Peran</th></tr>
<tr><td><i style="background:{C}"></i> Karbon</td><td>{C}</td><td>Huruf S, teks, latar gelap</td></tr>
<tr><td><i style="background:{Y}"></i> Kuning</td><td>{Y}</td><td>Lembar pertama, tombol utama</td></tr>
<tr><td><i style="background:{P}"></i> Merah muda</td><td>{P}</td><td>Lembar kedua</td></tr>
<tr><td><i style="background:{B}"></i> Biru</td><td>{B}</td><td>Lembar ketiga</td></tr></table>
<p style="margin-top:24px;margin-left:0">Nama ditulis dengan Archivo 800, lebar 108%. Contoh: "Tulis sekali, tembus ke semua formulir."</p></section>

<section><h2>Aturan</h2>
<table><tr><td>Ruang kosong</td><td>Seperempat tinggi tanda di semua sisi</td></tr>
<tr><td>Ukuran minimum</td><td>Tanda 16 px dengan versi kecil, lockup setinggi 24 px</td></tr>
<tr><td>Latar</td><td>Karbon, putih, atau lembar pucat. Di atas foto, pakai versi satu warna</td></tr>
<tr><td>Yang dihindari</td><td>Mengganti urutan warna lembar, meluruskan tangga, memberi bayangan, membulatkan sudut, menaruh logo PENS di dalam lockup yang sama</td></tr></table></section>
</body>
</html>
"""
