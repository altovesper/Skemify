import { CATALOG, KOMPONEN_INFO, LINK, getCatalog } from '@/domain/catalog';
import { deadlineOf, fmtDate, fmtRange } from '@/domain/dates';
import { entryTitle } from '@/domain/entry';
import { computeProgress, fmtKredit } from '@/domain/progress';
import { WAJIB, rupaOf } from '@/domain/rupa';
import { STATUS_LABEL, STATUS_ORDER, type Entry } from '@/domain/types';
import { actions, useStore } from '@/state/store';
import { MapKecil, MapKegiatan } from '@/components/gambar/Isi';
import { Tumpukan, type Lapis } from '@/components/gambar/Tumpukan';
import { Footer } from '@/components/layout/Footer';
import { Pager, usePages } from '@/components/ui/primitives';
import './progress.css';

const round = (n: number) => Math.round(n * 1000) / 1000;

/** Required activities at the bottom, present or not, then everything the student collected. */
function pile(entries: Entry[], reguler: boolean): Lapis[] {
  const live = entries.filter((e) => e.status !== 'ditolak' && e.kredit);
  const lapis = (e: Entry): Lapis => ({ id: e.id, kategori: e.kategori, kredit: e.kredit!, judul: entryTitle(e), rupa: e.status === 'disetujui' ? 'sah' : 'tunggu' });
  const order = (e: Entry) => CATALOG.findIndex((c) => c.id === e.kategori);
  const own = [...live].sort((a, b) => order(a) - order(b)).map(lapis);
  if (!reguler) return own;
  const gaps = WAJIB.filter((id) => !live.some((e) => e.kategori === id)).map((id): Lapis => ({ id: `kosong:${id}`, kategori: id, kredit: getCatalog(id).kredit ?? 0, judul: rupaOf(id).pendek, rupa: 'kosong' }));
  return [...own, ...gaps].sort((a, b) => CATALOG.findIndex((c) => c.id === a.kategori) - CATALOG.findIndex((c) => c.id === b.kategori));
}

function tenggat(e: Entry): { text: string; kelas: string } | null {
  if (e.status === 'disetujui' || e.status === 'ditolak' || e.status === 'diajukan') return null;
  const d = deadlineOf(e.tglMulai, e.tglSelesai);
  if (!d || d.state === 'aman' || d.state === 'bebas') return null;
  return d.state === 'lewat' ? { text: `Lewat sejak ${fmtDate(d.batas)}`, kelas: 'is-lewat' } : { text: `Ajukan sebelum ${fmtDate(d.batas)}, sisa ${d.sisaHari} hari`, kelas: 'is-dekat' };
}

export function ProgressView() {
  const entries = useStore((s) => s.entries);
  const reguler = useStore((s) => s.profile.program) === 'reguler';
  const p = computeProgress(entries);
  const sisa = Math.max(0, round(p.target - p.total));
  const urgent = (e: Entry) => (tenggat(e) ? 0 : e.kredit == null ? 1 : 2);
  const pages = usePages([...entries].sort((a, b) => urgent(a) - urgent(b)));
  const lapis = pile(entries, reguler);
  const batas = entries
    .filter((e) => !['diajukan', 'disetujui', 'ditolak'].includes(e.status))
    .flatMap((e) => { const d = deadlineOf(e.tglMulai, e.tglSelesai); return d && d.state !== 'bebas' ? [{ e, d }] : []; })
    .sort((a, b) => a.d.sisaHari - b.d.sisaHari)
    .slice(0, 3);

  const pick = (id: string) => (id.startsWith('kosong:') ? actions.addEntry(id.slice(7)) : actions.select(id));

  return (
    <div className="pg">
      <section className="pg-top">
        <div className="pg-say">
          <h1>{p.total === 0 ? 'Tumpukanmu masih kosong' : sisa > 0 ? `Kurang ${fmtKredit(sisa)} lagi` : p.sah >= p.target ? 'Syarat 3,0 terpenuhi' : 'Cukup, tinggal menunggu disetujui'}</h1>
          <p>{p.total === 0 ? 'Setiap kegiatan menambah satu map. Tebalnya sama dengan nilainya, dan toga ada di garis 3,0.' : `${fmtKredit(p.total)} dari ${fmtKredit(p.target)} SKEM sudah punya formulir. Klik map untuk membukanya.`}</p>
          <dl className="pg-angka">
            <div><dt><i className="lg-sah" />Disetujui</dt><dd>{fmtKredit(p.sah)}</dd></div>
            <div><dt><i className="lg-tunggu" />Masih diproses</dt><dd>{fmtKredit(p.menunggu)}</dd></div>
          </dl>
          <div className="pg-komp">
            <h2>{reguler ? 'Tiga komponen yang harus terisi' : 'Program PJJ bebas memilih komponen'}</h2>
            {p.komponen.map((k) => {
              const total = round(k.sah + k.menunggu);
              const target = k.target ?? round(p.target - 1.75);
              const warna = rupaOf({ 1: 'pkkmb', 2: 'mentoring', 3: 'penalaran' }[k.komponen]).map;
              return (
                <div key={k.komponen}>
                  <p><b>{KOMPONEN_INFO[k.komponen].nama}</b><span>{fmtKredit(total)}{reguler && ` dari ${fmtKredit(target)}`}</span></p>
                  <div className="pg-bar" role="img" aria-label={`${fmtKredit(total)} dari ${fmtKredit(target)}`}><i style={{ width: `${Math.min(100, (total / target) * 100)}%`, background: warna }} /></div>
                </div>
              );
            })}
          </div>
          {p.tanpaNilai > 0 && <p className="pg-tanpa">{p.tanpaNilai} kegiatan belum punya nilai, jadi belum masuk tumpukan.</p>}
        </div>
        <Tumpukan lapis={lapis} label="Tumpukan map menuju 3,0 SKEM" onPick={pick} />
      </section>

      <section className="pg-list">
        <div>
          <h2>Semua kegiatan</h2>
          {entries.length === 0 ? (
            <div className="pg-empty">
              <MapKegiatan kategori="penalaran" />
              <div><p>Belum ada kegiatan. Taruh sertifikat pertamamu, formulirnya langsung jadi.</p><button type="button" className="btn btn-utama" onClick={() => actions.setView('form')}>Buka map sertifikat</button></div>
            </div>
          ) : (
            <>
              <ul>
                {pages.rows.map((e) => {
                  const t = tenggat(e);
                  return (
                    <li key={e.id}>
                      <button type="button" onClick={() => actions.select(e.id)}>
                        <MapKecil kategori={e.kategori} size={44} />
                        <span><b>{entryTitle(e)}</b><small className={t?.kelas}>{t?.text ?? (fmtRange(e.tglMulai, e.tglSelesai) || 'Tanggal kosong')}</small></span>
                        <span className="pg-st">{STATUS_LABEL[e.status]}</span>
                        <span className="pg-nl">{e.kredit != null ? fmtKredit(e.kredit) : 'Isi nilai'}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <Pager {...pages} noun="kegiatan" />
            </>
          )}
        </div>
        <div>
          <h2>Sampai mana</h2>
          <ol className="pg-status">
            {STATUS_ORDER.map((s) => {
              const n = entries.filter((e) => e.status === s).length;
              return <li key={s} className={n ? '' : 'is-nol'}><b>{n}</b><span>{STATUS_LABEL[s]}</span></li>;
            })}
          </ol>
          {batas.length > 0 && (
            <>
              <h2 className="pg-h-batas">Ajukan lebih dulu</h2>
              <ul className="pg-batas">{batas.map(({ e, d }) => <li key={e.id}><button type="button" onClick={() => actions.select(e.id)}><b>{d.sisaHari < 0 ? 'Lewat' : `${d.sisaHari} hari`}</b><span>{entryTitle(e)}<small>Batasnya {fmtDate(d.batas)}</small></span></button></li>)}</ul>
            </>
          )}
          <p className="pg-resmi">Hitungan ini dari isianmu sendiri. Nilai resminya ada di <a className="link" href={LINK.monitor} target="_blank" rel="noreferrer">Sistem Monitoring SKEM</a>.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
