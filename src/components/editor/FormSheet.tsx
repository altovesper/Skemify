import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { getCatalog } from '@/domain/catalog';
import { fmtRange, todayISO } from '@/domain/dates';
import type { History } from '@/domain/entry';
import { EMPTY_PROFILE, type Entry, type Profile } from '@/domain/types';
import { actions } from '@/state/store';
import { SignatureControl } from './SignatureDialog';
import './sheet.css';

const PLACES = ['Daring (Zoom Meeting)', 'Daring (Google Meet)', 'Kampus PENS, Surabaya'];
const PROOFS = ['Sertifikat', 'Piagam', 'SK Kepengurusan', 'Surat Tugas', 'Surat Keterangan', 'Foto Kegiatan'];

interface RowProps {
  label: string;
  htmlFor?: string;
  /** Required and still blank: the row stays yellow until it is filled. */
  blank?: boolean;
  hint?: ReactNode;
  children: ReactNode;
}

function Row({ label, htmlFor, blank = false, hint, children }: RowProps) {
  return (
    <div className="fs-row" data-blank={blank || undefined}>
      <label htmlFor={htmlFor}>{label}</label>
      <div>
        {children}
        {hint && <p className="fs-hint">{hint}</p>}
      </div>
    </div>
  );
}

function Quick({ values, onPick }: { values: string[]; onPick: (v: string) => void }) {
  return <p className="fs-quick">{values.map((v) => <button key={v} type="button" onClick={() => onPick(v)}>{v}</button>)}</p>;
}

/** Moves the cursor to the first yellow row, or to the certificate box when only the proof is missing. */
export function focusBlank(root: ParentNode = document): void {
  const target = root.querySelector<HTMLElement>('.fs-row[data-blank] input') ?? document.querySelector<HTMLElement>('[data-proof]');
  target?.focus();
  target?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

interface Props {
  profile: Profile;
  entry: Entry | null;
  history?: History;
}

/** The official form as the editor: same sections and order as the printed page, every row typed in place. */
export function FormSheet({ profile, entry, history }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const setP = actions.updateProfile;
  const set = (patch: Partial<Entry>) => entry && actions.updateEntry(entry.id, patch);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Enter' || !(e.target instanceof HTMLInputElement) || e.target.type === 'checkbox') return;
    e.preventDefault();
    const all = [...(root.current?.querySelectorAll<HTMLInputElement>('.fs-row input:not([type=checkbox])') ?? [])];
    all[all.indexOf(e.target) + 1]?.focus();
  };

  const printed = entry ? fmtRange(entry.tglMulai, entry.tglSelesai) : '';
  const nama = entry?.nama.trim() ?? '';
  // Guideline: the activity name must be written in full, never as an acronym
  const short = entry !== null && getCatalog(entry.kategori).komponen === 3 && /^[A-Z0-9 ]{2,12}$/.test(nama);

  return (
    <div className="fs" ref={root} onKeyDown={onKey}>
      <div className="fs-head">
        <h2>Formulir Kegiatan SKEM</h2>
        <p>Susunannya sama dengan formulir resmi. Enter untuk pindah ke baris berikutnya.</p>
      </div>

      <section>
        <header>
          <h3>I. Identitas Mahasiswa</h3>
          <select aria-label="Program" value={profile.program} onChange={(e) => setP({ program: e.target.value as Profile['program'] })}>
            <option value="reguler">Program reguler</option>
            <option value="pjj">Program PJJ</option>
          </select>
        </header>
        <Row label="Nama Lengkap" htmlFor="p-nama" blank={!profile.nama.trim()}>
          <input id="p-nama" autoComplete="name" placeholder="Ketik namamu" value={profile.nama} onChange={(e) => setP({ nama: e.target.value })} />
        </Row>
        <Row label="NRP" htmlFor="p-nrp" blank={!profile.nrp.trim()}>
          <input id="p-nrp" inputMode="numeric" autoComplete="off" placeholder="Nomor mahasiswa" value={profile.nrp} onChange={(e) => setP({ nrp: e.target.value })} />
        </Row>
        <Row label="Program Studi" htmlFor="p-prodi" blank={!profile.prodi.trim()}>
          <input id="p-prodi" autoComplete="off" placeholder="Misalnya D3 Teknik Informatika" value={profile.prodi} onChange={(e) => setP({ prodi: e.target.value })} />
        </Row>
        <Row label="Departemen" htmlFor="p-dept" blank={!profile.departemen.trim()}>
          <input id="p-dept" autoComplete="off" placeholder="Departemen prodimu" value={profile.departemen} onChange={(e) => setP({ departemen: e.target.value })} />
        </Row>
      </section>

      <section>
        <header><h3>II. Informasi Kegiatan</h3></header>
        {entry ? (
          <>
            <Row label="Nama Kegiatan" htmlFor="e-nama" blank={!nama} hint={short && 'Tulis nama lengkapnya, bukan singkatan. Formulir dengan singkatan bisa dikembalikan.'}>
              <input id="e-nama" list="dl-nama" autoComplete="off" placeholder="Nama lengkap, bukan singkatan" value={entry.nama} onChange={(e) => set({ nama: e.target.value })} />
            </Row>
            <Row label="Tanggal Kegiatan" htmlFor="e-mulai" blank={!entry.tglMulai} hint={printed && `Tercetak ${printed}`}>
              <span className="fs-dates">
                <input id="e-mulai" type="date" value={entry.tglMulai} onChange={(e) => set({ tglMulai: e.target.value, tglSelesai: entry.tglSelesai && entry.tglSelesai <= e.target.value ? '' : entry.tglSelesai })} />
                <span className="fs-until">
                  <span>sampai</span>
                  <input type="date" className={entry.tglSelesai ? undefined : 'is-empty'} aria-label="Tanggal selesai, bila lebih dari sehari" min={entry.tglMulai || undefined} value={entry.tglSelesai} onChange={(e) => set({ tglSelesai: e.target.value })} />
                </span>
              </span>
            </Row>
            <Row label="Lokasi / Platform" htmlFor="e-lokasi" blank={!entry.lokasi.trim()}>
              <input id="e-lokasi" list="dl-lokasi" autoComplete="off" placeholder="Tempat acara atau aplikasi rapatnya" value={entry.lokasi} onChange={(e) => set({ lokasi: e.target.value })} />
              {!entry.lokasi && <Quick values={PLACES} onPick={(v) => set({ lokasi: v })} />}
            </Row>
            <Row label="Penyelenggara" htmlFor="e-penyelenggara" blank={!entry.penyelenggara.trim()}>
              <input id="e-penyelenggara" list="dl-penyelenggara" autoComplete="off" placeholder="Organisasi atau panitia" value={entry.penyelenggara} onChange={(e) => set({ penyelenggara: e.target.value })} />
            </Row>
            <Row label="Jenis Lampiran Bukti" htmlFor="e-lampiran" blank={!entry.jenisLampiran.trim()}>
              <input id="e-lampiran" list="dl-lampiran" autoComplete="off" value={entry.jenisLampiran} onChange={(e) => set({ jenisLampiran: e.target.value })} />
              {!entry.jenisLampiran && <Quick values={PROOFS} onPick={(v) => set({ jenisLampiran: v })} />}
            </Row>
            <datalist id="dl-nama">{history?.nama.slice(0, 20).map((v) => <option key={v} value={v} />)}</datalist>
            <datalist id="dl-lokasi">{[...new Set([...(history?.lokasi ?? []), ...PLACES])].slice(0, 20).map((v) => <option key={v} value={v} />)}</datalist>
            <datalist id="dl-penyelenggara">{history?.penyelenggara.slice(0, 20).map((v) => <option key={v} value={v} />)}</datalist>
            <datalist id="dl-lampiran">{PROOFS.map((v) => <option key={v} value={v} />)}</datalist>
          </>
        ) : (
          ['Nama Kegiatan', 'Tanggal Kegiatan', 'Lokasi / Platform', 'Penyelenggara', 'Jenis Lampiran Bukti'].map((l) => (
            <div className="fs-row is-idle" key={l}><span>{l}</span><div>Terisi dari sertifikatmu</div></div>
          ))
        )}
      </section>

      {entry && (
        <>
          <section>
            <header>
              <h3>III. Verifikasi</h3>
              <label className="fs-check"><input type="checkbox" checked={entry.isiVerifikator} onChange={(e) => set({ isiVerifikator: e.target.checked })} />Cetak nama verifikator</label>
            </header>
            {entry.isiVerifikator && (
              <>
                <Row label="Nama Verifikator" htmlFor="p-verif"><input id="p-verif" autoComplete="off" placeholder="Nama Dosen Wali beserta gelar" value={profile.verifikator} onChange={(e) => setP({ verifikator: e.target.value })} /></Row>
                <Row label="Jabatan" htmlFor="p-jab"><input id="p-jab" autoComplete="off" value={profile.jabatanVerifikator} onChange={(e) => setP({ jabatanVerifikator: e.target.value })} /></Row>
              </>
            )}
            <div className="fs-row is-idle"><span>{entry.isiVerifikator ? 'Tanggal, Keputusan, TTD' : 'Semua baris'}</span><div>Ditulis Dosen Wali di kertas</div></div>
          </section>

          <section>
            <header>
              <h3>IV. Pernyataan Mahasiswa</h3>
              <label className="fs-check"><input type="checkbox" checked={entry.tanggalSurat === null} onChange={(e) => set({ tanggalSurat: e.target.checked ? null : todayISO() })} />Pakai tanggal unduh</label>
            </header>
            <Row label="Kota dan Tanggal" htmlFor="p-kota">
              <span className="fs-dates">
                <input id="p-kota" autoComplete="off" value={profile.kota || EMPTY_PROFILE.kota} onChange={(e) => setP({ kota: e.target.value })} />
                {entry.tanggalSurat !== null && <input type="date" aria-label="Tanggal pernyataan" value={entry.tanggalSurat} onChange={(e) => set({ tanggalSurat: e.target.value || null })} />}
              </span>
            </Row>
            <div className="fs-row"><span>Tanda Tangan</span><div className="fs-sign"><SignatureControl /></div></div>
          </section>
        </>
      )}
    </div>
  );
}
