import { useEffect, useRef } from 'react';
import { BRAND } from '@/domain/brand';
import { LINK } from '@/domain/catalog';
import { computeProgress, fmtKredit } from '@/domain/progress';
import { backupNow, restoreFrom } from '@/state/commands';
import { actions, useStore, type View } from '@/state/store';
import { Icon, type IconName } from '@/components/ui/icons';
import { Mark } from '@/components/ui/Mark';

const TABS: Array<{ view: View; label: string; icon: IconName }> = [
  { view: 'form', label: 'Formulir', icon: 'file' },
  { view: 'progress', label: 'Progres', icon: 'chart' },
  { view: 'guide', label: 'Info Nilai', icon: 'book' },
];

/** Penunjuk progres menuju 3,0: kuning untuk total, hijau untuk yang sudah disetujui. */
function ProgressPill({ className = '' }: { className?: string }) {
  const entries = useStore((s) => s.entries);
  const p = computeProgress(entries);
  const pct = Math.min(100, (p.total / p.target) * 100);
  const pctSah = Math.min(100, (p.sah / p.target) * 100);
  const done = p.total >= p.target;

  return (
    <button
      type="button"
      onClick={() => actions.setView('progress')}
      title="Lihat progres SKEM"
      className={`group items-center gap-2.5 rounded-[3px] border border-sheet/20 bg-white/5 px-2.5 py-1.5 text-left transition-colors hover:bg-white/10 sm:gap-3 sm:px-3 hidden sm:flex ${className}`}
    >
      <span className="hidden text-[12px] leading-tight text-sheet/75 sm:block">
        Progres
        <br />
        SKEM
      </span>
      <span className="relative block h-2.5 w-24 overflow-hidden rounded-[2px] border border-sheet/30 bg-black/25 xl:w-40">
        <span className="absolute inset-y-0 left-0 bg-sun transition-[width] duration-500" style={{ width: `${pct}%` }} />
        <span className="absolute inset-y-0 left-0 bg-leaf transition-[width] duration-500" style={{ width: `${pctSah}%` }} />
      </span>
      <span className="flex items-center gap-1 font-mono text-[14px] leading-none">
        <b className="font-medium text-sun">{fmtKredit(p.total)}</b>
        <span className="text-sheet/55">/ {fmtKredit(p.target)}</span>
        {done && <Icon name="check" size={14} className="text-leaf" />}
      </span>
    </button>
  );
}

function DataMenu({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const restore = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current?.open && e.target instanceof Node && !ref.current.contains(e.target)) ref.current.open = false;
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const run = (fn: () => void) => () => {
    if (ref.current) ref.current.open = false;
    fn();
  };

  return (
    <details ref={ref} className={`relative ${className}`}>
      <summary className="btn list-none border-sheet/30 text-sheet hover:bg-white/10 [&::-webkit-details-marker]:hidden">
        <Icon name="archive" size={15} /> Data
      </summary>
      <div className="absolute right-0 z-30 mt-2 flex w-64 flex-col gap-1 rounded-[4px] border border-line bg-sheet p-2 text-ink shadow-[0_14px_30px_-14px_rgba(5,6,30,0.7)]">
        <input ref={restore} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void restoreFrom(f); e.target.value = ''; }} />
        <button type="button" className="btn btn-ghost justify-start" onClick={run(() => void backupNow())}><Icon name="download" size={15} /> Cadangkan semua data</button>
        <button type="button" className="btn btn-ghost justify-start" onClick={run(() => restore.current?.click())}><Icon name="upload" size={15} /> Pulihkan dari cadangan</button>
        <hr className="my-1 border-line" />
        <button type="button" className="btn btn-ghost justify-start" onClick={run(() => actions.setPromo(true))}><Icon name="user" size={15} /> Tentang SCRIPTA Team</button>
        <a className="btn btn-ghost justify-start" href={LINK.daftar} target="_blank" rel="noreferrer"><Icon name="link" size={15} /> Sistem Pengajuan</a>
        <a className="btn btn-ghost justify-start" href={LINK.monitor} target="_blank" rel="noreferrer"><Icon name="link" size={15} /> Sistem Monitoring</a>
        <a className="btn btn-ghost justify-start" href={LINK.pedoman} target="_blank" rel="noreferrer"><Icon name="link" size={15} /> Pedoman SKEM</a>
        <p className="px-2 pt-1 text-[13.5px] leading-snug text-muted">Data tersimpan hanya di browser ini. Cadangkan sebelum ganti perangkat atau menghapus data browser.</p>
      </div>
    </details>
  );
}

export function Header({ wide = false }: { wide?: boolean }) {
  const view = useStore((s) => s.view);

  return (
    <header className="relative z-20 border-b border-white/15 bg-navy text-sheet">
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 py-2 sm:gap-x-6 sm:py-2.5 ${wide ? 'px-[max(clamp(20px,5vw,96px),calc(50vw-840px))]' : 'px-3 sm:px-4'}`}>
        <button type="button" onClick={() => actions.setView('form')} className="group order-1 flex items-center gap-3 rounded-[6px] text-left" aria-label={`${BRAND.name}, ke halaman formulir`}>
          <Mark size={42} />
          <span className="leading-none">
            <span className="block font-display text-[25px] font-extrabold tracking-tight">
              {BRAND.name}
            </span>
            <span className="mt-1 hidden text-[13px] text-sheet/75 xl:block">{BRAND.slogan}</span>
          </span>
        </button>

        <nav aria-label="Halaman" className="order-3 flex w-full gap-1 rounded-[3px] bg-black/25 p-1 sm:order-2 sm:w-auto">
          {TABS.map((t) => {
            const active = view === t.view;
            return (
              <button
                key={t.view}
                type="button"
                title={t.label}
                aria-label={t.label}
                aria-current={active ? 'page' : undefined}
                onClick={() => actions.setView(t.view)}
                className={`flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] px-2.5 py-1.5 text-[15px] sm:px-3 font-semibold transition-colors ${active ? 'bg-sun text-ink' : 'text-sheet/80 hover:bg-white/10 hover:text-white'}`}
              >
                <Icon name={t.icon} size={16} />
                <span className="whitespace-nowrap">{t.label}</span>
              </button>
            );
          })}
        </nav>

        <ProgressPill className="order-4 ml-auto sm:order-3" />
        <DataMenu className="order-2 ml-auto sm:order-4 sm:ml-0" />
      </div>
    </header>
  );
}
