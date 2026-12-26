import { useCallback, useEffect, useRef, useState } from 'react';
import type { Entry, Profile } from '@/domain/types';
import { usePdfBytes } from '@/hooks/hooks';
import { loadPdfjs } from '@/services/pdfjs';

/** Gambar ulang halaman PDF ke canvas. Canvas baru dirakit dulu lalu ditukar sekaligus agar tidak berkedip. */
function PdfPages({ bytes, onDrawn }: { bytes: Uint8Array; onDrawn: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  // On phones the pane starts hidden, so its width is 0 until it is opened.
  useEffect(() => {
    if (!host.current) return;
    let timer = 0;
    const watch = new ResizeObserver(([box]) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWidth(Math.round(box.contentRect.width)), 80);
    });
    watch.observe(host.current);
    return () => {
      window.clearTimeout(timer);
      watch.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el || !width) return;
    let cancelled = false;

    const render = async () => {
      const pdfjs = await loadPdfjs();
      const task = pdfjs.getDocument({ data: bytes.slice() });
      const doc = await task.promise;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvases: HTMLCanvasElement[] = [];
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: (width / base.width) * dpr });
        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.className = 'pv-page';
        await page.render({ canvas, viewport }).promise;
        canvases.push(canvas);
        if (cancelled) break;
      }
      await task.destroy();
      if (!cancelled) {
        el.replaceChildren(...canvases);
        onDrawn();
      }
    };

    void render();
    return () => {
      cancelled = true;
    };
  }, [bytes, width, onDrawn]);

  return <div ref={host} className="w-full" />;
}

/** The PDF exactly as it will be downloaded. */
export function Preview({ profile, entry }: { profile: Profile; entry: Entry }) {
  const { bytes, busy, error } = usePdfBytes(profile, [entry]);
  const [drawn, setDrawn] = useState(false);
  const onDrawn = useCallback(() => setDrawn(true), []);
  return (
    <div aria-busy={busy}>
      <header className="pv-head"><h2>Formulir resminya</h2><span>Berubah saat kamu mengetik</span></header>
      {error && <p className="pv-err">{error}. Periksa berkas buktinya, lalu coba lagi.</p>}
      {!drawn && !error && <div className="pv-wait" aria-label="Menyusun PDF">{[60, 34, 0, 90, 90, 90, 90, 0, 90, 90, 90].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>}
      {bytes && <PdfPages bytes={bytes} onDrawn={onDrawn} />}
    </div>
  );
}
