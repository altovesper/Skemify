import { useRef, useState } from 'react';
import type { Entry } from '@/domain/types';
import { storeFile } from '@/services/files';
import { actions, notify } from '@/state/store';
import { Icon } from '@/components/ui/icons';
import { Suggestions } from './Suggestions';

const size = (n: number) => (n > 1_048_576 ? `${(n / 1_048_576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** The proof that is attached behind the form, and what could be read from it. */
export function EvidenceFiles({ entry }: { entry: Entry }) {
  const picker = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  const add = async (files: File[]) => {
    if (!files.length) return;
    setBusy(true);
    for (const f of files) {
      try {
        const stored = await storeFile(f);
        actions.attach(entry.id, [stored.attachment]);
      } catch (e) {
        notify(e instanceof Error ? e.message : 'Gagal menambah berkas', 'error');
      }
    }
    setBusy(false);
  };

  const empty = entry.files.length === 0;
  return (
    <section className="pad pad-proof">
      <h3>Berkas bukti</h3>
      <input ref={picker} type="file" accept="application/pdf,image/*" multiple hidden onChange={(e) => { void add(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      {!empty && (
        <ul className="mt-3">
          {entry.files.map((f) => (
            <li key={f.id} className="proof">
              <Icon name="file" size={18} />
              <span className="min-w-0 flex-1 truncate" title={f.name}>{f.name}</span>
              <span className="tabular-nums">{size(f.size)}</span>
              <button type="button" aria-label={`Hapus ${f.name}`} onClick={() => void actions.detach(entry.id, f.id)}><Icon name="close" size={16} /></button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        data-dropzone
        data-proof
        className={`drop ${over ? 'is-over' : ''}`}
        onClick={() => picker.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setOver(false); void add(Array.from(e.dataTransfer.files)); }}
      >
        <Icon name="upload" size={20} />
        <span>{busy ? 'Memproses berkas' : empty ? 'Lampirkan sertifikat. Ikut tercetak di belakang formulir.' : 'Tambah bukti lain'}</span>
      </button>
      <Suggestions entry={entry} />
    </section>
  );
}
