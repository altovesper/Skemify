import { useState, type ReactNode } from 'react';
import { EntryEditor, EntrySide } from '@/components/editor/EntryEditor';
import { Start } from '@/components/editor/Start';
import { GuideView } from '@/components/guide/GuideView';
import { Landing } from '@/components/home/Landing';
import { Header } from '@/components/layout/Header';
import { DropOverlay, Toast } from '@/components/layout/Overlays';
import { ScriptaPromo } from '@/components/layout/ScriptaPromo';
import { Sidebar } from '@/components/layout/Sidebar';
import { ProgressView } from '@/components/progress/ProgressView';
import { useGlobalDrop } from '@/hooks/hooks';
import { importFiles } from '@/state/commands';
import { useStore } from '@/state/store';

type Pane = 'list' | 'edit' | 'side' | 'pdf';

const PANES: Array<[Pane, string]> = [
  ['list', 'Daftar'],
  ['edit', 'Isi'],
  ['side', 'Bukti'],
  ['pdf', 'PDF'],
];

function Page({ children }: { children: ReactNode }) {
  return <main className="scroll-thin min-h-0 flex-1 overflow-auto">{children}</main>;
}

export default function App() {
  const entries = useStore((s) => s.entries);
  const selectedId = useStore((s) => s.selectedId);
  const view = useStore((s) => s.view);
  const [pane, setPane] = useState<Pane>('edit');
  const drop = useGlobalDrop((files) => {
    void importFiles(files);
    setPane('edit');
  });

  const entry = entries.find((e) => e.id === selectedId) ?? null;
  const landing = view === 'form' && entries.length === 0;
  const workspace = view === 'form' && !landing;

  return (
    <div className="flex h-full flex-col">
      <Header wide={landing} />
      {view === 'progress' && <Page><ProgressView /></Page>}
      {view === 'guide' && <Page><GuideView /></Page>}
      {landing && <Page><Landing /></Page>}
      {workspace && (
        <main className={`work desk-ground ${entry ? '' : 'is-adding'}`}>
          <div className={pane === 'list' ? 'is-on' : ''}><Sidebar onOpen={() => setPane('edit')} /></div>
          <section className={`mid ${pane === 'edit' || pane === 'pdf' ? 'is-on' : ''}`} aria-label="Isi formulir">
            {entry
              ? <EntryEditor key={entry.id} entry={entry} pdf={pane === 'pdf'} onPdf={(v) => setPane(v ? 'pdf' : 'edit')} onProof={() => setPane('side')} />
              : <div className="mid-scroll scroll-thin"><Start><h2>Tambah kegiatan</h2></Start></div>}
          </section>
          {entry && <section className={`side scroll-thin ${pane === 'side' ? 'is-on' : ''}`} aria-label="Bukti dan nilai"><EntrySide key={entry.id} entry={entry} /></section>}
        </main>
      )}

      {workspace && (
        <nav className="pane-nav" aria-label="Panel">
          {(entry ? PANES : PANES.slice(0, 2)).map(([p, label]) => <button key={p} type="button" aria-current={pane === p ? 'page' : undefined} onClick={() => setPane(p)}>{label}</button>)}
        </nav>
      )}

      <DropOverlay active={drop === 'global'} />
      <ScriptaPromo />
      <Toast />
    </div>
  );
}
