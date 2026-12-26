import { useEffect, useState } from 'react';
import { fmtRange } from '@/domain/dates';
import type { TextSuggestion } from '@/domain/guess';
import type { Entry } from '@/domain/types';
import { suggestionsForFile } from '@/services/intake';
import { actions } from '@/state/store';
import { Icon } from '@/components/ui/icons';

/** Saran dari lapisan teks PDF bukti: klik untuk mengisi kolom. Hanya membaca teks yang sudah ada di PDF, tanpa OCR. */
export function Suggestions({ entry }: { entry: Entry }) {
  const pdf = entry.files.find((f) => f.kind === 'pdf');
  const [sug, setSug] = useState<TextSuggestion | null>(null);

  useEffect(() => {
    let alive = true;
    setSug(null);
    if (pdf) void suggestionsForFile(pdf.id).then((s) => alive && setSug(s));
    return () => {
      alive = false;
    };
  }, [pdf?.id]);

  if (!sug) return null;
  const fill = (patch: Partial<Entry>) => actions.updateEntry(entry.id, patch);

  const dates = sug.dates.filter((d, i, a) => a.findIndex((x) => x.start === d.start && x.end === d.end) === i);
  const groups: Array<{ title: string; items: Array<{ key: string; text: string; apply: () => void; done: boolean }> }> = [
    {
      title: 'Tanggal',
      items: dates.map((d) => ({
        key: `${d.start}${d.end}`,
        text: fmtRange(d.start, d.end),
        done: entry.tglMulai === d.start && entry.tglSelesai === d.end,
        apply: () => fill({ tglMulai: d.start, tglSelesai: d.end }),
      })),
    },
    { title: 'Nama kegiatan', items: sug.judul.map((t) => ({ key: t, text: t, done: entry.nama === t, apply: () => fill({ nama: t }) })) },
    { title: 'Penyelenggara', items: sug.penyelenggara.map((t) => ({ key: t, text: t, done: entry.penyelenggara === t, apply: () => fill({ penyelenggara: t }) })) },
    { title: 'Lokasi / platform', items: sug.lokasi.map((t) => ({ key: t, text: t, done: entry.lokasi === t, apply: () => fill({ lokasi: t }) })) },
  ].filter((g) => g.items.length > 0);

  if (groups.length === 0 && sug.lines.length === 0) return null;

  return (
    <div className="read">
      <h3>Terbaca di sertifikat</h3>
      <dl>
        {groups.map((g) => (
          <div key={g.title}>
            <dt>{g.title}</dt>
            {g.items.map((it) => (
              <dd key={it.key}><button type="button" aria-pressed={it.done} onClick={it.apply}><span>{it.text}</span>{it.done && <Icon name="check" size={17} />}</button></dd>
            ))}
          </div>
        ))}
      </dl>
      {groups.length === 0 && <p className="mt-2 text-[14.5px]">Tanggal dan penyelenggaranya tidak dikenali. Pilih dari teksnya di bawah.</p>}
      {sug.lines.length > 0 && (
        <details className="mt-3 text-[14.5px]">
          <summary className="cursor-pointer py-1.5 font-semibold underline underline-offset-3">Semua teks sertifikat</summary>
          <ul className="scroll-thin mt-1 max-h-64 overflow-auto bg-white">
            {sug.lines.map((l, i) => (
              <li key={`${i}-${l}`} className="border-b border-line-soft px-3 py-2 last:border-0">
                <p className="break-words">{l}</p>
                <p className="mt-1 flex flex-wrap gap-x-4 [&_button]:min-h-7 [&_button]:cursor-pointer [&_button]:underline [&_button]:underline-offset-3">
                  <button type="button" onClick={() => fill({ nama: l })}>Jadikan nama</button>
                  <button type="button" onClick={() => fill({ penyelenggara: l })}>Penyelenggara</button>
                  <button type="button" onClick={() => fill({ lokasi: l })}>Lokasi</button>
                </p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
