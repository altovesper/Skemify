import { useEffect, useState } from 'react';
import type { TextSuggestion } from '@/domain/guess';
import type { Entry } from '@/domain/types';
import { suggestionsForFile } from '@/services/intake';

export type Bacaan = TextSuggestion | null;

/** What could be read from the first PDF proof. Text layer only, photos are not read. */
export function useBacaan(entry: Entry): Bacaan {
  const id = entry.files.find((f) => f.kind === 'pdf')?.id;
  const [sug, setSug] = useState<Bacaan>(null);
  useEffect(() => {
    let alive = true;
    setSug(null);
    if (id) void suggestionsForFile(id).then((s) => alive && setSug(s));
    return () => { alive = false; };
  }, [id]);
  return sug;
}
