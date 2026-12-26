import { useMemo, useState } from 'react';
import { AKTIVITAS, BIDANG_LABEL, type Aktivitas, type Bidang } from '@/domain/nilai';
import { fmtKredit } from '@/domain/progress';
import { rupaOf } from '@/domain/rupa';
import { actions } from '@/state/store';
import { MapKecil } from '@/components/gambar/Isi';
import { Pager, usePages } from '@/components/ui/primitives';

const BIDANG: Bidang[] = ['penalaran', 'organisasi', 'minat-bakat', 'lainnya'];
const topOf = (a: Aktivitas) => Math.max(...a.opsi.map((o) => o.nilai));
const lowOf = (a: Aktivitas) => Math.min(...a.opsi.map((o) => o.nilai));

/** Level by role. Every value is a button that starts the form with that choice filled in. */
function Tabel({ a }: { a: Aktivitas }) {
  const r = rupaOf(a.bidang);
  const tingkat = [...new Set(a.opsi.map((o) => o.tingkat))];
  const peran = [...new Set(a.opsi.map((o) => o.peran))];
  const start = (t: string, p: string, nilai: number) => actions.addEntry(a.bidang, { aktivitasId: a.id, tingkat: t, peran: p, kredit: nilai, jenisLampiran: a.lampiran[0] });
  return (
    <article className="cn-tabel" style={{ '--c': r.map, '--m': r.muda } as React.CSSProperties}>
      <header>
        <h2>{a.judul}</h2>
        <p>Bukti: {a.lampiran.join(' atau ').toLowerCase()}{a.durasi && `. Dihitung per ${a.durasi.toLowerCase().replace(/^1 /, '')}`}.</p>
      </header>
      <div className="scroll-thin" data-geser={peran.length > 2 || undefined}>
        <table>
          <thead><tr><th scope="col">{a.tingkatLabel}</th>{peran.map((p) => <th key={p} scope="col">{p || 'Nilai'}</th>)}</tr></thead>
          <tbody>
            {tingkat.map((t) => (
              <tr key={t}>
                <th scope="row">{t || 'Semua'}</th>
                {peran.map((p) => {
                  const o = a.opsi.find((x) => x.tingkat === t && x.peran === p);
                  return <td key={p}>{o ? <button type="button" title="Buat formulir dengan pilihan ini" aria-label={`Buat formulir: ${[t, p].filter(Boolean).join(', ')}, nilai ${fmtKredit(o.nilai)}`} style={{ background: `color-mix(in srgb, var(--c) ${Math.round(16 + (o.nilai / 1.5) * 84)}%, #fff)` }} onClick={() => start(t, p, o.nilai)}>{fmtKredit(o.nilai)}</button> : <span aria-label="Tidak ada">-</span>}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cn-kaki">Klik nilainya untuk langsung membuat formulirnya.</p>
    </article>
  );
}

/** Find an activity, see what it is worth. */
export function CariNilai() {
  const [bidang, setBidang] = useState<Bidang | null>(null);
  const [q, setQ] = useState('');
  const [id, setId] = useState('pen-seminar');
  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return AKTIVITAS.filter((a) => (!bidang || a.bidang === bidang) && words.every((w) => `${a.judul} ${BIDANG_LABEL[a.bidang]} ${a.opsi.map((o) => `${o.tingkat} ${o.peran}`).join(' ')}`.toLowerCase().includes(w)))
      .sort((a, b) => BIDANG.indexOf(a.bidang) - BIDANG.indexOf(b.bidang) || topOf(b) - topOf(a));
  }, [bidang, q]);
  const pages = usePages(list);
  const open = list.find((a) => a.id === id) ?? list[0];
  const filter = (b: Bidang | null) => { setBidang(b); pages.setPage(0); };

  return (
    <div className="cn">
      <div className="cn-kiri">
        <input className="input" type="search" aria-label="Cari kegiatan" placeholder="Cari: seminar, juara, panitia" value={q} onChange={(e) => { setQ(e.target.value); pages.setPage(0); }} />
        <div className="cn-bidang" role="group" aria-label="Bidang">
          <button type="button" aria-pressed={!bidang} onClick={() => filter(null)}>Semua</button>
          {BIDANG.map((b) => <button key={b} type="button" aria-pressed={bidang === b} style={{ '--c': rupaOf(b).map } as React.CSSProperties} onClick={() => filter(b)}>{rupaOf(b).pendek}</button>)}
        </div>
        <ul>
          {pages.rows.map((a) => (
            <li key={a.id}>
              <button type="button" aria-current={a === open || undefined} style={{ '--m': rupaOf(a.bidang).muda } as React.CSSProperties} onClick={() => setId(a.id)}>
                <MapKecil kategori={a.bidang} size={38} />
                <b>{a.judul}</b>
                <span>{lowOf(a) === topOf(a) ? fmtKredit(topOf(a)) : `${fmtKredit(lowOf(a))} - ${fmtKredit(topOf(a))}`}</span>
              </button>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="cn-nol">Tidak ada kegiatan dengan kata "{q}". Coba kata yang lebih umum, misalnya lomba atau pelatihan.</p>}
        <Pager {...pages} noun="kegiatan" />
      </div>
      {open && <Tabel a={open} />}
    </div>
  );
}
