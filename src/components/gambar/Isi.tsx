import type { ReactNode } from 'react';
import { rupaOf } from '@/domain/rupa';

const INK = '#12281c';
const P = '#fff';

/** What sticks out of each folder. Drawn on 0..120 by 0..100, everything below y 58 is hidden by the flap. */
const BENDA: Record<string, ReactNode> = {
  pkkmb: (
    <>
      <path d="M46 0 58 20h4L74 0" fill="none" stroke="#ff5f96" strokeWidth="5" />
      <rect x="36" y="18" width="48" height="56" rx="5" fill={P} />
      <rect x="53" y="22" width="14" height="4" rx="2" fill={INK} />
      <circle cx="60" cy="40" r="7.5" fill="#ffc93a" />
      <path d="M46 60c0-8 6-12 14-12s14 4 14 12z" fill="#2fc177" />
    </>
  ),
  opp: (
    <>
      <path d="M34 34 78 12v46L34 48z" fill={P} />
      <rect x="22" y="33" width="16" height="17" rx="5" fill="#ff5f96" />
      <path d="M38 50h13l5 22H44z" fill="#ff5f96" />
      <ellipse cx="78" cy="35" rx="6" ry="23" fill="#ffc93a" />
      <path d="M91 23l9-6M93 35h11M91 47l9 6" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  'lkmm-pratd': (
    <>
      <rect x="30" y="14" width="46" height="60" rx="4" fill="#ff94bd" />
      <rect x="30" y="14" width="11" height="60" rx="4" fill="#ee6a9c" />
      <rect x="48" y="24" width="21" height="13" rx="2" fill={P} />
      <path d="m78 66 14-46 9 3-14 46-7 6z" fill="#ffc93a" />
      <path d="m92 20 2-7 9 3-2 7z" fill={INK} />
    </>
  ),
  'lkmm-td': (
    <>
      <path d="M60 4v10" stroke={INK} strokeWidth="5" />
      <rect x="26" y="10" width="68" height="60" rx="3" fill={P} />
      <rect x="22" y="8" width="76" height="8" rx="3" fill={INK} />
      <rect x="37" y="42" width="11" height="28" fill="#6cb2ff" />
      <rect x="54" y="32" width="11" height="38" fill="#ffc93a" />
      <rect x="71" y="24" width="11" height="46" fill="#2fc177" />
    </>
  ),
  mentoring: (
    <>
      <path d="M60 24C48 14 32 14 20 18v52c14-4 28-3 40 6 12-9 26-10 40-6V18c-12-4-28-4-40 6z" fill={P} />
      <path d="M60 24v50" stroke="#cfd8d2" strokeWidth="3" />
      <path d="M29 30c8-1 15 0 22 4M29 41c8-1 15 0 22 4M91 30c-8-1-15 0-22 4M91 41c-8-1-15 0-22 4" stroke="#8fa597" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M76 12h11v28l-5.500-5-5.500 5z" fill="#ff5f96" />
    </>
  ),
  organisasi: (
    <>
      <circle cx="32" cy="32" r="10" fill="#6cb2ff" />
      <path d="M14 74c0-20 7-29 18-29s18 9 18 29z" fill="#6cb2ff" />
      <circle cx="88" cy="32" r="10" fill="#ff94bd" />
      <path d="M70 74c0-20 7-29 18-29s18 9 18 29z" fill="#ff94bd" />
      <circle cx="60" cy="22" r="12" fill={P} />
      <path d="M38 76c0-26 9-39 22-39s22 13 22 39z" fill={P} />
      <path d="m60 40 5 6-5 16-5-16z" fill={INK} />
    </>
  ),
  penalaran: (
    <>
      <path d="M38 12h44v18c0 14-9 24-22 24S38 44 38 30z" fill="#ffc93a" />
      <path d="M38 18H25c0 14 5 21 15 22M82 18h13c0 14-5 21-15 22" stroke="#eba90c" strokeWidth="5.500" fill="none" />
      <rect x="55" y="52" width="10" height="22" fill="#eba90c" />
      <path d="m60 18 3.600 7.400 8.100 1.100-5.900 5.700 1.400 8.100-7.200-3.900-7.200 3.900 1.400-8.100-5.900-5.700 8.100-1.100z" fill={P} />
    </>
  ),
  'minat-bakat': (
    <>
      <circle cx="48" cy="40" r="26" fill={P} />
      <path d="M22 40h52M48 14v52M30 21c10 10 10 28 0 38M66 21c-10 10-10 28 0 38" stroke={INK} strokeWidth="3" fill="none" />
      <path d="M84 48V14l18-5v34" stroke={INK} strokeWidth="5" fill="none" />
      <ellipse cx="79" cy="49" rx="8" ry="6" fill={INK} />
      <ellipse cx="97" cy="44" rx="8" ry="6" fill={INK} />
    </>
  ),
  lainnya: (
    <>
      <rect x="34" y="4" width="5" height="72" rx="2.500" fill={INK} />
      <path d="M39 9c14-6 24 6 46 0v20c-22 6-32-6-46 0z" fill="#e8413c" />
      <path d="M39 29c14-6 24 6 46 0v20c-22 6-32-6-46 0z" fill={P} />
    </>
  ),
};

/** A closed-up folder with the object of its activity showing. */
export function MapKegiatan({ kategori, className = '', kosong = false }: { kategori: string; className?: string; kosong?: boolean }) {
  const r = rupaOf(kategori);
  return (
    <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
      <path d="M6 44c0-5 3-8 8-8h28c5 0 6 2 9 6l3 4h52c5 0 8 3 8 8v46H6z" fill={r.tua} />
      {!kosong && BENDA[kategori]}
      <path d="M2 64c0-5 3-7 7-7h102c4 0 7 2 7 7l-4 41c0 5-3 7-8 7H14c-5 0-8-2-8-7z" fill={r.map} />
      <rect x="18" y="72" width="38" height="20" rx="3" fill="#fff" />
      <path d="M24 79h26M24 85.500h16" stroke={INK} strokeWidth="2.600" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

/** Small folder used beside a title in lists. */
export function MapKecil({ kategori, size = 34 }: { kategori: string; size?: number }) {
  const r = rupaOf(kategori);
  return (
    <svg viewBox="0 0 40 34" width={size} height={size * 0.85} aria-hidden="true" className="shrink-0">
      <path d="M2 6c0-2.500 1.500-4 4-4h9c2 0 3 .8 4 2.300L20.500 7H34c2.500 0 4 1.500 4 4v18H2z" fill={r.tua} />
      <path d="M7 8h26v16H7z" fill="#fff" />
      <path d="M1 16c0-2 1-3 3-3h32c2 0 3 1 3 3l-1.500 14c-.2 2-1.300 3-3.300 3H5.800c-2 0-3.100-1-3.300-3z" fill={r.map} />
    </svg>
  );
}

export function Toga() {
  return (
    <svg viewBox="0 0 150 92" width="150" height="92" aria-hidden="true">
      <path d="M38 44v26c10 11 64 11 74 0V44z" fill="#25402f" />
      <path d="M75 8 146 38 75 68 4 38z" fill={INK} />
      <path d="M75 38 124 47v22" stroke="#ffc93a" strokeWidth="4.500" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 67h12l3 21h-18z" fill="#ffc93a" />
      <circle cx="75" cy="38" r="4.500" fill="#ffc93a" />
    </svg>
  );
}
