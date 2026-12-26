import { useState } from 'react';
import { deadlineOf, fmtRange } from '@/domain/dates';
import { entryMissing, entryTitle, profileMissing } from '@/domain/entry';
import { fmtKredit } from '@/domain/progress';
import { exportMergedFor, exportZipFor } from '@/state/commands';
import { actions, useStore } from '@/state/store';
import { STATUS_LABEL } from '@/domain/types';
import { Icon } from '@/components/ui/icons';
import { BulkDialog } from './BulkDialog';

type ExportMode = 'zip' | 'pdf';

const MODE_KEY = 'skemify.exportMode';

function readMode(): ExportMode {
  try {
    return localStorage.getItem(MODE_KEY) === 'pdf' ? 'pdf' : 'zip';
  } catch {
    return 'zip';
  }
}

export function Sidebar({ onOpen }: { onOpen: () => void }) {
  const entries = useStore((s) => s.entries);
  const selectedId = useStore((s) => s.selectedId);
  const checked = useStore((s) => s.checked);
  const profile = useStore((s) => s.profile);
  const [bulk, setBulk] = useState(false);
  const [mode, setMode] = useState<ExportMode>(readMode);
  const chooseMode = (m: ExportMode) => {
    setMode(m);
    try {
      localStorage.setItem(MODE_KEY, m);
    } catch {
      /* penyimpanan dimatikan, pilihan hanya berlaku sesi ini */
    }
  };

  const exportIds = checked.length > 0 ? checked : entries.map((e) => e.id);
  const ready = entries.filter((e) => exportIds.includes(e.id));
  const blocked = profileMissing(profile).length > 0 || ready.some((e) => entryMissing(e).length > 0);
  const allChecked = entries.length > 0 && checked.length === entries.length;

  return (
    <aside className="stack" aria-label="Daftar formulir">
      <div className="stack-top">
        <button type="button" className="act" onClick={() => { actions.select(null); onOpen(); }}><Icon name="plus" size={19} />Tambah kegiatan</button>
      </div>
      <label className="stack-all">
        <input type="checkbox" checked={allChecked} onChange={() => actions.setChecked(allChecked ? [] : entries.map((e) => e.id))} />
        {checked.length > 0 ? `${checked.length} dipilih` : `${entries.length} formulir`}
      </label>
      <ul className="scroll-thin">
        {entries.map((e) => {
          const missing = entryMissing(e).length;
          const late = deadlineOf(e.tglMulai, e.tglSelesai)?.state === 'lewat' && e.status !== 'disetujui';
          return (
            <li key={e.id} className={e.id === selectedId ? 'is-open' : ''}>
              <input type="checkbox" aria-label={`Pilih ${entryTitle(e)}`} checked={checked.includes(e.id)} onChange={() => actions.toggleChecked(e.id)} />
              <button type="button" aria-current={e.id === selectedId || undefined} onClick={() => { actions.select(e.id); onOpen(); }}>
                <b className="line-clamp-2">{entryTitle(e)}</b>
                <small>{fmtRange(e.tglMulai, e.tglSelesai) || 'Belum ada tanggal'}{e.kredit != null && `, nilai ${fmtKredit(e.kredit)}`}</small>
                <small>{late ? 'Lewat batas 1 tahun' : missing > 0 ? `${missing} kolom kosong` : STATUS_LABEL[e.status]}</small>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="stack-out">
        <label>
          <span>Unduh sebagai</span>
          <select value={mode} onChange={(e) => chooseMode(e.target.value === 'pdf' ? 'pdf' : 'zip')}>
            <option value="zip">ZIP, satu PDF per kegiatan</option>
            <option value="pdf">Satu PDF gabungan</option>
          </select>
        </label>
        <button type="button" className="act" disabled={blocked || ready.length === 0} onClick={() => void (mode === 'zip' ? exportZipFor(exportIds) : exportMergedFor(exportIds))}>
          <Icon name="download" size={19} />Unduh {ready.length} formulir
        </button>
        {blocked && <p className="mt-2 leading-snug">Bisa diunduh setelah semua kolom terisi.</p>}
        {checked.length > 0 && (
          <div className="stack-more">
            <button type="button" onClick={() => setBulk(true)}>Edit sekaligus</button>
            <button type="button" onClick={() => void actions.remove(checked)}>Hapus {checked.length}</button>
          </div>
        )}
      </div>
      {bulk && <BulkDialog ids={checked} onClose={() => setBulk(false)} />}
    </aside>
  );
}
