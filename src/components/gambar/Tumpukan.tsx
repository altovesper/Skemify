import { TARGET_SKEM } from '@/domain/catalog';
import { fmtKredit } from '@/domain/progress';
import { rupaOf } from '@/domain/rupa';
import { Icon } from '@/components/ui/icons';
import { Toga } from './Isi';
import './tumpukan.css';

export interface Lapis {
  id: string;
  kategori: string;
  kredit: number;
  judul?: string;
  /** sah: approved, tunggu: still on its way, kosong: required but not there yet */
  rupa?: 'sah' | 'tunggu' | 'kosong';
}

const TICKS = [0, 0.5, 1, 1.5, 2, 2.5, 3];

/** Folders stacked against a ruler. The thickness of each one is its credit value, and the cap sits at 3,0. */
export function Tumpukan({ lapis, label, onPick, className = '' }: { lapis: Lapis[]; label: string; onPick?: (id: string) => void; className?: string }) {
  const sum = lapis.reduce((a, l) => a + l.kredit, 0);
  const max = Math.max(TARGET_SKEM, sum);
  const pct = (n: number) => `${(n / max) * 100}%`;
  return (
    <div className={`tp ${className}`} role={onPick ? 'group' : 'img'} aria-label={label}>
      <div className="tp-ruler" aria-hidden="true">
        {TICKS.map((t) => <span key={t} style={{ bottom: pct(t) }} className={t === TARGET_SKEM ? 'is-goal' : ''}>{fmtKredit(t)}</span>)}
      </div>
      <div className="tp-area">
        <div className="tp-goal" style={{ bottom: pct(TARGET_SKEM) }} aria-hidden="true"><Toga /></div>
        <div className="tp-stack">
          {lapis.map((l, i) => {
            const r = rupaOf(l.kategori);
            const tall = l.kredit >= 0.19;
            const style = { height: pct(l.kredit), '--c': r.map, '--d': r.tua, '--x': `${[0, 7, -5, 4, -8, 2, 6, -3][i % 8]}px` } as React.CSSProperties;
            const inner = tall && l.judul && <><b>{l.judul}</b>{l.rupa === 'sah' && <Icon name="check" size={16} />}<i>{fmtKredit(l.kredit)}</i></>;
            const cls = `tp-lapis is-${l.rupa ?? 'sah'}`;
            return onPick
              ? <button key={l.id} type="button" className={cls} style={style} title={`${l.judul}, ${fmtKredit(l.kredit)}`} aria-label={`${l.judul}, ${fmtKredit(l.kredit)}${l.rupa === 'kosong' ? ', belum ada' : ''}`} onClick={() => onPick(l.id)}>{inner}</button>
              : <span key={l.id} className={cls} style={style}>{inner}</span>;
          })}
        </div>
      </div>
    </div>
  );
}
