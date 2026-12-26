import { useMemo, useState } from 'react';
import { collectHistory, entryMissing, profileMissing } from '@/domain/entry';
import type { Entry } from '@/domain/types';
import { exportSingle } from '@/services/exporter';
import { actions, notify, useStore } from '@/state/store';
import { Icon } from '@/components/ui/icons';
import { Preview } from '@/components/preview/Preview';
import { EvidenceFiles } from './EvidenceFiles';
import { focusBlank, FormSheet } from './FormSheet';
import { StatusPanel } from './StatusPanel';
import { Worth } from './Worth';

/** The middle column: the sheet being filled, or the PDF it becomes. One button always holds the next step. */
export function EntryEditor({ entry, pdf, onPdf, onProof }: { entry: Entry; pdf: boolean; onPdf: (v: boolean) => void; onProof: () => void }) {
  const profile = useStore((s) => s.profile);
  const entries = useStore((s) => s.entries);
  const history = useMemo(() => collectHistory(entries), [entries]);
  const missing = [...profileMissing(profile), ...entryMissing(entry)];
  const onlyProof = missing.length === 1 && missing[0] === 'Berkas bukti';
  const [busy, setBusy] = useState(false);

  const download = async () => {
    setBusy(true);
    try {
      await exportSingle(profile, entry);
      if (entry.status === 'draf') actions.updateEntry(entry.id, { status: 'dicetak' });
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Gagal membuat PDF', 'error');
    }
    setBusy(false);
  };

  const next = () => {
    if (onlyProof) onProof();
    else onPdf(false);
    requestAnimationFrame(() => focusBlank());
  };

  return (
    <>
      <div className="mid-bar">
        <div className="segs" role="group" aria-label="Tampilan formulir">
          <button type="button" className="seg" aria-pressed={!pdf} onClick={() => onPdf(false)}>Isi</button>
          <button type="button" className="seg" aria-pressed={pdf} onClick={() => onPdf(true)}>Lihat PDF</button>
        </div>
        {missing.length > 0 ? (
          <button type="button" className="act" onClick={next} title={missing.join(', ')}>{onlyProof ? 'Lampirkan bukti' : `Isi ${missing.length} yang kosong`}</button>
        ) : (
          <button type="button" className="act" disabled={busy} onClick={() => void download()}><Icon name="download" size={19} />{busy ? 'Menyusun PDF' : 'Unduh PDF'}</button>
        )}
      </div>
      <div className="mid-scroll scroll-thin">
        {pdf ? <Preview profile={profile} entry={entry} /> : <FormSheet profile={profile} entry={entry} history={history} />}
      </div>
    </>
  );
}

export function EntrySide({ entry }: { entry: Entry }) {
  const profile = useStore((s) => s.profile);
  return (
    <div className="side-stack">
      <EvidenceFiles entry={entry} />
      <Worth entry={entry} />
      <StatusPanel entry={entry} profile={profile} />
    </div>
  );
}
