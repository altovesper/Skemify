import { useState, type ReactNode } from 'react';
import { Icon } from './icons';

export function Field({ label, htmlFor, hint, className = '', children }: { label: string; htmlFor?: string; hint?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

export const PER_PAGE = 5;

/** Five rows per page everywhere. The page follows the list when it gets shorter. */
export function usePages<T>(items: T[], per = PER_PAGE) {
  const [want, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(items.length / per));
  const page = Math.min(want, pages - 1);
  return { rows: items.slice(page * per, page * per + per), page, pages, setPage, total: items.length, per };
}

export function Pager({ page, pages, setPage, total, per, noun }: { page: number; pages: number; setPage: (n: number) => void; total: number; per: number; noun: string }) {
  if (pages < 2) return null;
  return (
    <nav className="pager" aria-label={`Halaman ${noun}`}>
      <span>{page * per + 1} sampai {Math.min(total, (page + 1) * per)} dari {total}</span>
      <div>
        <button type="button" aria-label="Sebelumnya" disabled={page === 0} onClick={() => setPage(page - 1)}><Icon name="chevron" size={20} className="rotate-180" /></button>
        <button type="button" aria-label="Berikutnya" disabled={page === pages - 1} onClick={() => setPage(page + 1)}><Icon name="chevron" size={20} /></button>
      </div>
    </nav>
  );
}
