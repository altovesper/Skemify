import type { ReactNode } from 'react';
import { Toga } from './Isi';

const INK = '#12281c';
const lines = (x: number, y: number, ws: number[], c = '#9fb3a6') => ws.map((w, i) => <rect key={i} x={x} y={y + i * 15} width={w} height="6" rx="3" fill={c} />);
const Kertas = ({ x, y, r = 0, c = '#fff', children }: { x: number; y: number; r?: number; c?: string; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect width="96" height="126" rx="6" fill={c} />{children}</g>
);

const GAMBAR: Record<string, ReactNode> = {
  taruh: (
    <>
      <path d="M46 86c0-8 5-12 12-12h70c8 0 10 3 14 9l5 8h110c8 0 12 5 12 12v90H46z" fill="#159a57" />
      {[['#fff', 62, 34, -12], ['#ffc93a', 118, 16, -2], ['#ff94bd', 178, 26, 9]].map(([c, x, y, r]) => (
        <g key={c} transform={`translate(${x} ${y}) rotate(${r})`}><rect width="104" height="80" rx="5" fill={c as string} /><rect x="14" y="16" width="52" height="8" rx="4" fill={INK} />{lines(14, 36, [68, 44], INK)}</g>
      ))}
      <path d="M36 116c0-7 4-10 10-10h228c6 0 10 3 10 10l-8 82c-1 8-5 11-12 11H56c-7 0-11-3-12-11z" fill="#2fc177" />
      <rect x="66" y="132" width="78" height="42" rx="5" fill="#fff" />{lines(77, 145, [54, 34], INK)}
    </>
  ),
  periksa: (
    <>
      <rect x="26" y="30" width="268" height="172" rx="12" fill="#fff" />
      <rect x="44" y="50" width="112" height="24" rx="6" fill="#e2f0ff" /><rect x="54" y="59" width="64" height="7" rx="3.500" fill={INK} />
      <rect x="44" y="84" width="112" height="24" rx="6" fill="#e2f0ff" /><rect x="54" y="93" width="82" height="7" rx="3.500" fill={INK} />
      <rect x="44" y="118" width="112" height="24" rx="6" fill="#ffd45e" /><path d="M56 123v14" stroke={INK} strokeWidth="3" />
      <rect x="44" y="152" width="112" height="24" rx="6" fill="#e2f0ff" /><rect x="54" y="161" width="48" height="7" rx="3.500" fill={INK} />
      <rect x="176" y="46" width="102" height="140" rx="4" fill="#ffe1ec" />
      <rect x="188" y="58" width="46" height="7" rx="3.500" fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x="188" y={76 + i * 20} width="26" height="13" fill="#fff" /><rect x="216" y={76 + i * 20} width="50" height="13" fill={i === 2 ? '#ffd45e' : '#fff'} /></g>)}
    </>
  ),
  cetak: (
    <>
      <Kertas x={66} y={40} r={-7} c="#ffc93a" />
      <Kertas x={108} y={30} r={3} c="#6cb2ff" />
      <Kertas x={128} y={48}><rect x="14" y="16" width="42" height="8" rx="4" fill={INK} />{lines(14, 36, [68, 60, 68])}<path d="M18 106c10-22 14-22 14-6s8 8 14-6 8 12 16 4 8-4 14-2" stroke="#1d3fa8" strokeWidth="4.500" fill="none" strokeLinecap="round" /></Kertas>
      <path d="m212 150 52-74 18 12-52 74-22 9z" fill="#ff5f96" /><path d="m208 171 4-21 18 12z" fill={INK} />
    </>
  ),
  ajukan: (
    <>
      <g transform="translate(94 8) scale(.86)"><Toga /></g>
      {[['#6cb2ff', 40], ['#2fc177', 32], ['#ff94bd', 20], ['#ffc93a', 26]].reduce<{ y: number; out: ReactNode[] }>((a, [c, h], i) => {
        const y = a.y - (h as number);
        a.out.push(<rect key={c} x={66 + [0, 8, -5, 5][i]} y={y} width="188" height={(h as number) - 2} rx="5" fill={c as string} />, <path key={`${c}v`} d={`m${222 + [0, 8, -5, 5][i]} ${y + (h as number) / 2 - 1} 5 5 9-10`} stroke={INK} strokeWidth="3.500" fill="none" />);
        return { y, out: a.out };
      }, { y: 208, out: [] }).out}
      <path d="M36 209h248" stroke={INK} strokeWidth="4" />
    </>
  ),
};

export function GambarLangkah({ id }: { id: keyof typeof GAMBAR }) {
  return <svg viewBox="0 0 320 214" aria-hidden="true">{GAMBAR[id]}</svg>;
}
