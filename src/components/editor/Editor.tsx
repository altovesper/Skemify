import { useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Pane } from '@/App';
import { getCatalog } from '@/domain/catalog';
import { fmtRange, todayISO } from '@/domain/dates';
import { collectHistory, entryMissing, entryTitle, profileMissing } from '@/domain/entry';
import { rupaOf } from '@/domain/rupa';
import { EMPTY_PROFILE, type Entry, type Profile } from '@/domain/types';
import { exportSingle } from '@/services/exporter';
import { actions, notify, useStore } from '@/state/store';
import { MapKegiatan } from '@/components/gambar/Isi';
import { Icon } from '@/components/ui/icons';
import { Field } from '@/components/ui/primitives';
import { Bukti, SemuaTeks } from './Bukti';
import { Nilai } from './Nilai';
import { SignatureControl } from './SignatureDialog';
import { Status } from './Status';
import { useBacaan, type Bacaan } from './useBacaan';

const TEMPAT = ['Daring (Zoom Meeting)', 'Daring (Google Meet)', 'Kampus PENS, Surabaya'];
const LAMPIRAN = ['Sertifikat', 'Piagam', 'SK Kepengurusan', 'Surat Tugas', 'Surat Keterangan', 'Foto Kegiatan'];

/** Puts the cursor in the first required field that is still blank. */
function focusBlank(): void {
  const el = document.querySelector<HTMLElement>('.ed [data-blank]');
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function Bagian({ judul, aside, children, className = '' }: { judul: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return <section className={`bg ${className}`}><header><h2>{judul}</h2>{aside}</header>{children}</section>;
}

function Pilihan({ lead, items, onPick }: { lead: string; items: string[]; onPick: (v: string) => void }) {
  if (!items.length) return null;
  return <p className="ed-alt"><span>{lead}</span>{items.map((v) => <button key={v} type="button" onClick={() => onPick(v)}>{v}</button>)}</p>;
}

const IDENTITAS = [
  ['nama', 'Nama lengkap', 'Sesuai data akademik'],
  ['nrp', 'NRP', 'Nomor mahasiswa'],
  ['prodi', 'Program studi', 'D3 Teknik Informatika'],
  ['departemen', 'Departemen', 'Departemen prodimu'],
] as const;

function Identitas({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(() => profileMissing(profile).length > 0);
  if (!open) {
    return (
      <section className="ed-label">
        <div><b>{profile.nama}</b><span>{profile.nrp}</span></div>
        <p>{profile.prodi}, {profile.departemen}</p>
        <button type="button" className="link" onClick={() => setOpen(true)}>Ubah identitas</button>
      </section>
    );
  }
  return (
    <Bagian judul="Identitasmu" aside={profileMissing(profile).length === 0 && <button type="button" className="link" onClick={() => setOpen(false)}>Selesai</button>}>
      <p className="bg-note">Cukup sekali. Dipakai di semua formulir.</p>
      <div className="ed-grid">
        {IDENTITAS.map(([k, label, ph]) => (
          <Field key={k} label={label} htmlFor={`p-${k}`}><input id={`p-${k}`} className="input" data-blank={!profile[k].trim() || undefined} placeholder={ph} autoComplete={k === 'nama' ? 'name' : 'off'} inputMode={k === 'nrp' ? 'numeric' : undefined} value={profile[k]} onChange={(e) => actions.updateProfile({ [k]: e.target.value })} /></Field>
        ))}
        <Field label="Program" htmlFor="p-program"><select id="p-program" className="input" value={profile.program} onChange={(e) => actions.updateProfile({ program: e.target.value as Profile['program'] })}><option value="reguler">Reguler</option><option value="pjj">PJJ</option></select></Field>
      </div>
    </Bagian>
  );
}

function Kegiatan({ entry, baca }: { entry: Entry; baca: Bacaan }) {
  const entries = useStore((s) => s.entries);
  const history = useMemo(() => collectHistory(entries), [entries]);
  const set = (patch: Partial<Entry>) => actions.updateEntry(entry.id, patch);
  const nama = entry.nama.trim();
  // Guideline: the activity name must be written in full, never as an acronym
  const short = getCatalog(entry.kategori).komponen === 3 && /^[A-Z0-9 ]{2,12}$/.test(nama);
  const printed = fmtRange(entry.tglMulai, entry.tglSelesai);
  const other = (list: string[] | undefined, now: string) => (list ?? []).filter((v) => v !== now).slice(0, 3);
  const dates = (baca?.dates ?? []).filter((d, i, a) => a.findIndex((x) => x.start === d.start && x.end === d.end) === i && !(d.start === entry.tglMulai && d.end === entry.tglSelesai));
  const blank = (v: string) => !v.trim() || undefined;

  return (
    <Bagian judul="Isi formulir">
      <div className="ed-grid">
        <Field className="is-wide" label="Nama kegiatan" htmlFor="e-nama" hint={short && 'Tulis nama lengkapnya, bukan singkatan. Formulir dengan singkatan bisa dikembalikan.'}>
          <input id="e-nama" className="input" list="dl-nama" autoComplete="off" placeholder="Nama lengkap, bukan singkatan" data-blank={blank(entry.nama)} value={entry.nama} onChange={(e) => set({ nama: e.target.value })} />
          <Pilihan lead="Di sertifikat:" items={other(baca?.judul, entry.nama)} onPick={(v) => set({ nama: v })} />
        </Field>
        <Field label="Tanggal mulai" htmlFor="e-mulai">
          <input id="e-mulai" className="input" type="date" data-blank={blank(entry.tglMulai)} value={entry.tglMulai} onChange={(e) => set({ tglMulai: e.target.value, tglSelesai: entry.tglSelesai && entry.tglSelesai <= e.target.value ? '' : entry.tglSelesai })} />
        </Field>
        <Field label="Tanggal selesai" htmlFor="e-selesai">
          <input id="e-selesai" className="input" type="date" min={entry.tglMulai || undefined} value={entry.tglSelesai} onChange={(e) => set({ tglSelesai: e.target.value })} />
        </Field>
        <p className="is-wide ed-note">{printed ? `Tercetak "${printed}".` : ''} Tanggal selesai dikosongkan kalau acaranya hanya sehari.</p>
        {dates.length > 0 && <div className="is-wide"><Pilihan lead="Tanggal lain di sertifikat:" items={dates.map((d) => fmtRange(d.start, d.end))} onPick={(v) => { const d = dates.find((x) => fmtRange(x.start, x.end) === v); if (d) set({ tglMulai: d.start, tglSelesai: d.end }); }} /></div>}
        <Field className="is-wide" label="Penyelenggara" htmlFor="e-penyelenggara">
          <input id="e-penyelenggara" className="input" list="dl-penyelenggara" autoComplete="off" placeholder="Organisasi atau panitia" data-blank={blank(entry.penyelenggara)} value={entry.penyelenggara} onChange={(e) => set({ penyelenggara: e.target.value })} />
          <Pilihan lead="Di sertifikat:" items={other(baca?.penyelenggara, entry.penyelenggara)} onPick={(v) => set({ penyelenggara: v })} />
        </Field>
        <Field label="Lokasi atau platform" htmlFor="e-lokasi">
          <input id="e-lokasi" className="input" list="dl-lokasi" autoComplete="off" placeholder="Tempat acara atau aplikasi rapat" data-blank={blank(entry.lokasi)} value={entry.lokasi} onChange={(e) => set({ lokasi: e.target.value })} />
          <Pilihan lead={entry.lokasi ? 'Di sertifikat:' : 'Sering dipakai:'} items={entry.lokasi ? other(baca?.lokasi, entry.lokasi) : TEMPAT} onPick={(v) => set({ lokasi: v })} />
        </Field>
        <Field label="Jenis lampiran bukti" htmlFor="e-lampiran">
          <input id="e-lampiran" className="input" list="dl-lampiran" autoComplete="off" placeholder="Sertifikat, piagam, surat" data-blank={blank(entry.jenisLampiran)} value={entry.jenisLampiran} onChange={(e) => set({ jenisLampiran: e.target.value })} />
        </Field>
      </div>
      <SemuaTeks baca={baca} fill={set} />
      <datalist id="dl-nama">{history.nama.slice(0, 20).map((v) => <option key={v} value={v} />)}</datalist>
      <datalist id="dl-lokasi">{[...new Set([...history.lokasi, ...TEMPAT])].slice(0, 20).map((v) => <option key={v} value={v} />)}</datalist>
      <datalist id="dl-penyelenggara">{history.penyelenggara.slice(0, 20).map((v) => <option key={v} value={v} />)}</datalist>
      <datalist id="dl-lampiran">{LAMPIRAN.map((v) => <option key={v} value={v} />)}</datalist>
    </Bagian>
  );
}

function TandaTangan({ entry, profile }: { entry: Entry; profile: Profile }) {
  const set = (patch: Partial<Entry>) => actions.updateEntry(entry.id, patch);
  const setP = actions.updateProfile;
  return (
    <Bagian judul="Tanda tangan">
      <SignatureControl />
      <div className="ed-grid">
        <Field label="Kota" htmlFor="p-kota"><input id="p-kota" className="input" autoComplete="off" value={profile.kota || EMPTY_PROFILE.kota} onChange={(e) => setP({ kota: e.target.value })} /></Field>
        <Field label="Tanggal pernyataan" htmlFor="e-surat">
          <select id="e-surat" className="input" value={entry.tanggalSurat === null ? 'unduh' : 'pilih'} onChange={(e) => set({ tanggalSurat: e.target.value === 'unduh' ? null : todayISO() })}><option value="unduh">Tanggal saat diunduh</option><option value="pilih">Pilih sendiri</option></select>
          {entry.tanggalSurat !== null && <input className="input" type="date" aria-label="Tanggal pernyataan pilihan" value={entry.tanggalSurat} onChange={(e) => set({ tanggalSurat: e.target.value || null })} />}
        </Field>
      </div>
      <label className="ed-check"><input type="checkbox" checked={entry.isiVerifikator} onChange={(e) => set({ isiVerifikator: e.target.checked })} /><span>Cetak nama Dosen Wali<small>Keputusan dan tanda tangannya tetap ditulis Dosen Wali.</small></span></label>
      {entry.isiVerifikator && (
        <div className="ed-grid">
          <Field label="Nama Dosen Wali" htmlFor="p-verif"><input id="p-verif" className="input" autoComplete="off" placeholder="Lengkap dengan gelar" value={profile.verifikator} onChange={(e) => setP({ verifikator: e.target.value })} /></Field>
          <Field label="Jabatan" htmlFor="p-jab"><input id="p-jab" className="input" autoComplete="off" value={profile.jabatanVerifikator} onChange={(e) => setP({ jabatanVerifikator: e.target.value })} /></Field>
        </div>
      )}
    </Bagian>
  );
}

/** One form being filled. The button in its head always holds the next step. */
export function Editor({ entry, onPane, pdf }: { entry: Entry; onPane: (p: Pane) => void; pdf: boolean }) {
  const profile = useStore((s) => s.profile);
  const entries = useStore((s) => s.entries);
  const baca = useBacaan(entry);
  const [busy, setBusy] = useState(false);
  const missing = [...profileMissing(profile), ...entryMissing(entry)];
  const i = entries.findIndex((e) => e.id === entry.id);
  const next = entries.length > 1 ? entries[(i + 1) % entries.length] : null;

  const download = async () => {
    setBusy(true);
    try {
      await exportSingle(profile, entry);
      if (entry.status === 'draf') actions.updateEntry(entry.id, { status: 'dicetak' });
      notify('PDF diunduh. Cetak, lalu minta tanda tangan Dosen Wali.');
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Gagal membuat PDF', 'error');
    }
    setBusy(false);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'Enter' || !(e.target instanceof HTMLInputElement) || ['checkbox', 'radio', 'file'].includes(e.target.type)) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('.ed-grid :is(input, select)')];
    all[all.indexOf(e.target) + 1]?.focus();
  };

  return (
    <section className="ed scroll-thin" aria-label="Isi formulir" onKeyDown={onKey}>
      <div className="ed-head">
        <MapKegiatan kategori={entry.kategori} />
        <div><h1>{entryTitle(entry)}</h1><p>{rupaOf(entry.kategori).pendek}, formulir {i + 1} dari {entries.length}</p></div>
        <button type="button" className="btn btn-garis ed-pdf" onClick={() => onPane(pdf ? 'edit' : 'pdf')}>{pdf ? 'Kembali mengisi' : 'Lihat PDF'}</button>
        {missing.length > 0
          ? <button type="button" className="btn btn-utama" title={missing.join(', ')} onClick={() => { onPane('edit'); requestAnimationFrame(focusBlank); }}>Isi {missing.length} yang kosong</button>
          : <button type="button" className="btn btn-utama" disabled={busy} onClick={() => void download()}><Icon name="download" size={20} />{busy ? 'Menyusun PDF' : 'Unduh PDF'}</button>}
      </div>
      <div className="ed-body">
        <Identitas profile={profile} />
        <Bagian judul="Berkas bukti"><Bukti entry={entry} /></Bagian>
        <Kegiatan entry={entry} baca={baca} />
        <Bagian judul="Nilai SKEM" className="bg-nilai"><Nilai entry={entry} /></Bagian>
        <TandaTangan entry={entry} profile={profile} />
        <Bagian judul="Sudah sampai mana?"><Status entry={entry} profile={profile} /></Bagian>
        <div className="ed-foot">
          {next && <button type="button" className="btn btn-garis" onClick={() => actions.select(next.id)}><span>Berikutnya: {entryTitle(next)}</span><Icon name="chevron" size={19} /></button>}
          <button type="button" className="link" onClick={() => actions.duplicate(entry.id)}>Duplikat formulir</button>
          <button type="button" className="link" onClick={() => { if (window.confirm(`Hapus formulir "${entryTitle(entry)}" beserta buktinya? Ini tidak bisa dibatalkan.`)) void actions.remove([entry.id]); }}>Hapus formulir</button>
        </div>
      </div>
    </section>
  );
}
