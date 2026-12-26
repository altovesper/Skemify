import { useEffect, useRef } from 'react';
import { BRAND } from '@/domain/brand';
import { LINK } from '@/domain/catalog';
import { computeProgress, fmtKredit } from '@/domain/progress';
import { rupaOf } from '@/domain/rupa';
import { backupNow, restoreFrom } from '@/state/commands';
import { actions, useStore, type View } from '@/state/store';
import { Icon } from '@/components/ui/icons';
import { Mark } from '@/components/ui/Mark';
import './header.css';

const TABS: Array<[View, string]> = [['form', 'Formulir'], ['progress', 'Progres'], ['guide', 'Info Nilai']];

function DataMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const restore = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const shut = () => { if (ref.current) ref.current.open = false; };
    const away = (e: MouseEvent) => { if (e.target instanceof Node && !ref.current?.contains(e.target)) shut(); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && ref.current?.open) { shut(); ref.current.querySelector('summary')?.focus(); } };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, []);

  const run = (fn: () => void) => () => {
    if (ref.current) ref.current.open = false;
    fn();
  };

  return (
    <details ref={ref} className="hd-data">
      <summary>Data<Icon name="chevron" size={17} className="rotate-90" /></summary>
      <div>
        <input ref={restore} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void restoreFrom(f); e.target.value = ''; }} />
        <p>Isianmu tersimpan hanya di browser ini. Cadangkan sebelum ganti perangkat atau menghapus data browser.</p>
        <button type="button" onClick={run(() => void backupNow())}><Icon name="download" size={19} />Cadangkan semua data</button>
        <button type="button" onClick={run(() => restore.current?.click())}><Icon name="upload" size={19} />Pulihkan dari cadangan</button>
        <hr />
        <a href={LINK.daftar} target="_blank" rel="noreferrer"><Icon name="link" size={19} />Sistem Pengajuan SKEM</a>
        <a href={LINK.monitor} target="_blank" rel="noreferrer"><Icon name="link" size={19} />Sistem Monitoring SKEM</a>
        <a href={LINK.pedoman} target="_blank" rel="noreferrer"><Icon name="link" size={19} />Pedoman SKEM</a>
        <hr />
        <button type="button" onClick={run(() => actions.setPromo(true))}><Icon name="user" size={19} />Tentang SCRIPTA Team</button>
      </div>
    </details>
  );
}

/** Every activity as a slice of the way to 3,0. */
function Meter() {
  const entries = useStore((s) => s.entries);
  const p = computeProgress(entries);
  const max = Math.max(p.target, p.total);
  return (
    <button type="button" className="hd-meter" onClick={() => actions.setView('progress')} title="Lihat progres">
      <span className="hd-bar" aria-hidden="true">
        {entries.filter((e) => e.kredit && e.status !== 'ditolak').map((e) => <i key={e.id} style={{ width: `${(e.kredit! / max) * 100}%`, background: rupaOf(e.kategori).map }} />)}
      </span>
      <span><b>{fmtKredit(p.total)}</b> dari {fmtKredit(p.target)} SKEM</span>
    </button>
  );
}

export function Header({ wide = false }: { wide?: boolean }) {
  const view = useStore((s) => s.view);
  return (
    <header className={`hd ${wide ? 'is-wide' : ''}`}>
      <button type="button" className="hd-brand" onClick={() => actions.setView('form')} aria-label={`${BRAND.name}, ke halaman formulir`}><Mark size={40} />{BRAND.name}</button>
      <nav aria-label="Halaman">
        {TABS.map(([v, label]) => <button key={v} type="button" aria-current={view === v ? 'page' : undefined} onClick={() => actions.setView(v)}>{label}</button>)}
      </nav>
      <Meter />
      <DataMenu />
    </header>
  );
}
