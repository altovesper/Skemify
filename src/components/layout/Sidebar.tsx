import { useState } from 'react';
import { deadlineOf, fmtRange } from '@/domain/dates';
import { entryMissing, entryTitle, profileMissing } from '@/domain/entry';
import { fmtKredit } from '@/domain/progress';
import { exportMergedFor, exportZipFor } from '@/state/commands';
import { actions, useStore } from '@/state/store';
import { STATUS_LABEL, type Entry } from '@/domain/types';
import { MapKecil } from '@/components/gambar/Isi';
import { Icon } from '@/components/ui/icons';
import { Pager, usePages } from '@/components/ui/primitives';
import { BulkDialog } from './BulkDialog';

type ExportMode = 'zip' | 'pdf';
const MODE_KEY = 'skemify.exportMode';

function readMode(): ExportMode {
  try {
    return localStorage.getItem(MODE_KEY) === 'zip' ? 'zip' : 'pdf';
  } catch {
    return 'pdf';
  }
}

function stateOf(e: Entry, noProfile: boolean): string {
  if (e.status !== 'disetujui' && deadlineOf(e.tglMulai, e.tglSelesai)?.state === 'lewat') return 'Lewat batas 1 tahun';
  const missing = entryMissing(e).length;
  return missing > 0 && e.status === 'draf' ? `${missing} belum terisi` : e.status === 'draf' ? (noProfile ? 'Tinggal identitasmu' : 'Siap diunduh') : STATUS_LABEL[e.status];
}

export function Sidebar({ onOpen }: { onOpen: () => void }) {
  const entries = useStore((s) => s.entries);
  const selectedId = useStore((s) => s.selectedId);
  const checked = useStore((s) => s.checked);
  const profile = useStore((s) => s.profile);
  const [bulk, setBulk] = useState(false);
  const [mode, setMode] = useState<ExportMode>(readMode);
  const pages = usePages(entries);
  const choose = (m: ExportMode) => {
    setMode(m);
    try {
      localStorage.setItem(MODE_KEY, m);
    } catch {
      /* storage is off: the choice lasts for this visit */
    }
  };

  const ids = checked.length > 0 ? checked : entries.map((e) => e.id);
  const out = entries.filter((e) => ids.includes(e.id));
  const unfinished = out.filter((e) => entryMissing(e).length > 0).length;
  const noProfile = profileMissing(profile).length > 0;
  const all = checked.length === entries.length;

  return (
    <aside className="sb scroll-thin" aria-label="Daftar formulir">
      <button type="button" className="btn btn-garis" onClick={() => { actions.select(null); onOpen(); }}><Icon name="plus" size={20} />Tambah kegiatan</button>
      <label className="sb-all">
        <input type="checkbox" checked={all} onChange={() => actions.setChecked(all ? [] : entries.map((e) => e.id))} />
        {checked.length > 0 ? `${checked.length} dipilih` : `${entries.length} formulir`}
      </label>
      <ul>
        {pages.rows.map((e) => (
          <li key={e.id} className={e.id === selectedId ? 'is-open' : ''}>
            <input type="checkbox" aria-label={`Pilih ${entryTitle(e)}`} checked={checked.includes(e.id)} onChange={() => actions.toggleChecked(e.id)} />
            <button type="button" aria-current={e.id === selectedId || undefined} onClick={() => { actions.select(e.id); onOpen(); }}>
              <MapKecil kategori={e.kategori} />
              <span>
                <b>{entryTitle(e)}</b>
                <small>{fmtRange(e.tglMulai, e.tglSelesai) || 'Tanggal kosong'}</small>
                <small>{stateOf(e, noProfile)}{e.kredit != null && `, nilai ${fmtKredit(e.kredit)}`}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Pager {...pages} noun="formulir" />
      {checked.length > 0 && (
        <p className="sb-many">
          <button type="button" className="link" onClick={() => setBulk(true)}>Ubah sekaligus</button>
          <button type="button" className="link" onClick={() => { if (window.confirm(`Hapus ${checked.length} formulir beserta buktinya? Ini tidak bisa dibatalkan.`)) void actions.remove(checked); }}>Hapus {checked.length}</button>
        </p>
      )}
      <div className="sb-out">
        <fieldset>
          <legend>Unduh {out.length === entries.length ? 'semuanya' : 'yang dipilih'} sebagai</legend>
          <label><input type="radio" name="mode" checked={mode === 'pdf'} onChange={() => choose('pdf')} />Satu PDF gabungan</label>
          <label><input type="radio" name="mode" checked={mode === 'zip'} onChange={() => choose('zip')} />ZIP, satu berkas per kegiatan</label>
        </fieldset>
        <button type="button" className="btn btn-utama" disabled={noProfile || unfinished > 0 || out.length === 0} onClick={() => void (mode === 'zip' ? exportZipFor(ids) : exportMergedFor(ids))}><Icon name="download" size={20} />Unduh {out.length} formulir</button>
        {(noProfile || unfinished > 0) && <p>{noProfile ? 'Lengkapi identitasmu dulu.' : `${unfinished} formulir belum lengkap.`}</p>}
      </div>
      {bulk && <BulkDialog ids={checked} onClose={() => setBulk(false)} />}
    </aside>
  );
}
