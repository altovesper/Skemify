import { useEffect, useRef, useState } from 'react';
import { CATALOG, KOMPONEN_INFO, getCatalog } from '@/domain/catalog';
import { kreditFromText, kreditToText, sanitizeKredit } from '@/domain/kreditInput';
import type { Bidang } from '@/domain/nilai';
import { fmtKredit } from '@/domain/progress';
import type { Entry } from '@/domain/types';
import { actions } from '@/state/store';
import { Field } from '@/components/ui/primitives';
import { NilaiPicker } from './NilaiPicker';

/** Keeps the text as typed, so "0," is not rounded to "0" before the next digit arrives. */
function KreditInput({ id, value, onChange }: { id: string; value: number | null | undefined; onChange: (v: number | null) => void }) {
  const [text, setText] = useState(() => kreditToText(value));
  const emitted = useRef<number | null>(value ?? null);

  useEffect(() => {
    if ((value ?? null) !== emitted.current) {
      emitted.current = value ?? null;
      setText(kreditToText(value));
    }
  }, [value]);

  return (
    <input
      id={id}
      className="input"
      inputMode="decimal"
      placeholder="0,05"
      value={text}
      onChange={(e) => {
        const next = sanitizeKredit(e.target.value);
        const n = kreditFromText(next);
        setText(next);
        emitted.current = n;
        onChange(n);
      }}
    />
  );
}

/** What the activity is worth. Nothing here is printed; it feeds the pile. */
export function Nilai({ entry }: { entry: Entry }) {
  const set = (patch: Partial<Entry>) => actions.updateEntry(entry.id, patch);
  const cat = getCatalog(entry.kategori);

  /** Fields still holding the old category's defaults follow the new one; edited fields stay. */
  const changeKategori = (next: string) => {
    const from = getCatalog(entry.kategori), to = getCatalog(next);
    set({
      kategori: next,
      aktivitasId: undefined,
      tingkat: undefined,
      peran: undefined,
      kredit: to.kredit ?? (from.kredit === entry.kredit ? null : entry.kredit),
      nama: !entry.nama || entry.nama === from.nama ? to.nama : entry.nama,
      penyelenggara: !entry.penyelenggara || entry.penyelenggara === from.penyelenggara ? (to.penyelenggara ?? '') : entry.penyelenggara,
      jenisLampiran: !entry.jenisLampiran || entry.jenisLampiran === from.jenisLampiran ? (to.jenisLampiran ?? '') : entry.jenisLampiran,
    });
  };

  return (
    <div className="nl">
      <p className="nl-out" aria-live="polite">
        {entry.kredit != null ? <><b>{fmtKredit(entry.kredit)}</b><span>dari 3,0 SKEM</span></> : <span>Pilih tingkat dan peranmu, nilainya dihitung dari pedoman.</span>}
      </p>
      <div className="ed-grid">
        <Field className="is-wide" label="Kategori" htmlFor="e-kategori">
          <select id="e-kategori" className="input" value={entry.kategori} onChange={(e) => changeKategori(e.target.value)}>
            {([1, 2, 3] as const).map((k) => (
              <optgroup key={k} label={`Komponen ${k}, ${KOMPONEN_INFO[k].nama}`}>
                {CATALOG.filter((c) => c.komponen === k).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </optgroup>
            ))}
          </select>
        </Field>
        {cat.komponen === 3 && <NilaiPicker entry={entry} bidang={cat.id as Bidang} />}
        <Field label="Ubah nilainya sendiri" htmlFor="e-kredit" hint="Hanya untuk hitungan progres, tidak dicetak.">
          <KreditInput key={entry.id} id="e-kredit" value={entry.kredit} onChange={(v) => set({ kredit: v })} />
        </Field>
      </div>
    </div>
  );
}
