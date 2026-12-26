import { useEffect, useRef, useState } from 'react';
import { Editor } from '@/components/editor/Editor';
import { Tambah } from '@/components/editor/Tambah';
import { GuideView } from '@/components/guide/GuideView';
import { Landing } from '@/components/home/Landing';
import { Header } from '@/components/layout/Header';
import { DropOverlay, Toast } from '@/components/layout/Overlays';
import { ScriptaPromo } from '@/components/layout/ScriptaPromo';
import { Sidebar } from '@/components/layout/Sidebar';
import { Preview } from '@/components/preview/Preview';
import { ProgressView } from '@/components/progress/ProgressView';
import { rupaOf } from '@/domain/rupa';
import { useGlobalDrop } from '@/hooks/hooks';
import { importFiles } from '@/state/commands';
import { useStore } from '@/state/store';
import '@/components/editor/kerja.css';

export type Pane = 'list' | 'edit' | 'pdf';

const PANES: Array<[Pane, string]> = [['list', 'Daftar'], ['edit', 'Isi'], ['pdf', 'PDF']];

export default function App() {
  const entries = useStore((s) => s.entries);
  const selectedId = useStore((s) => s.selectedId);
  const profile = useStore((s) => s.profile);
  const view = useStore((s) => s.view);
  const [pane, setPane] = useState<Pane>('edit');
  const page = useRef<HTMLElement>(null);
  const drop = useGlobalDrop((files) => {
    void importFiles(files);
    setPane('edit');
  });

  const entry = entries.find((e) => e.id === selectedId) ?? null;
  const landing = view === 'form' && entries.length === 0;
  const kerja = view === 'form' && !landing;
  const rupa = kerja && entry ? rupaOf(entry.kategori) : null;
  const ground = rupa?.muda ?? { form: '#ffe1ec', progress: '#d5f3e1', guide: '#cfe6ff' }[view];

  useEffect(() => { page.current?.scrollTo(0, 0); }, [view]);

  return (
    <div className="flex h-full flex-col" style={{ '--ground': ground } as React.CSSProperties}>
      <Header wide={!kerja} />
      {!kerja && (
        <main ref={page} className="scroll-thin min-h-0 flex-1 overflow-auto">
          {landing && <Landing />}
          {view === 'progress' && <ProgressView />}
          {view === 'guide' && <GuideView />}
        </main>
      )}
      {kerja && (
        <main className={`kj ${entry ? `is-${pane}` : pane === 'list' ? 'is-list is-new' : 'is-edit is-new'}`} style={rupa ? ({ '--c': rupa.map, '--d': rupa.tua } as React.CSSProperties) : undefined}>
          <Sidebar onOpen={() => setPane('edit')} />
          {entry ? (
            <>
              <Editor key={entry.id} entry={entry} onPane={setPane} pdf={pane === 'pdf'} />
              <section className="kj-pdf scroll-thin" aria-label="Formulir resmi"><Preview profile={profile} entry={entry} /></section>
            </>
          ) : <Tambah />}
        </main>
      )}
      {kerja && (
        <nav className="kj-nav" aria-label="Panel">
          {(entry ? PANES : PANES.slice(0, 2)).map(([p, label]) => <button key={p} type="button" aria-current={pane === p ? 'page' : undefined} onClick={() => setPane(p)}>{label}</button>)}
        </nav>
      )}
      <DropOverlay active={drop === 'global'} />
      <ScriptaPromo />
      <Toast />
    </div>
  );
}
