import { useEffect, useRef } from 'react';
import type { Entry, Profile } from '@/domain/types';
import { usePdfBytes } from '@/hooks/hooks';
import { loadPdfjs } from '@/services/pdfjs';

/** Gambar ulang halaman PDF ke canvas. Canvas baru dirakit dulu lalu ditukar sekaligus agar tidak berkedip. */
function PdfPages({ bytes }: { bytes: Uint8Array }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;

    const render = async () => {
      const pdfjs = await loadPdfjs();
      const task = pdfjs.getDocument({ data: bytes.slice() });
      const doc = await task.promise;
      const width = el.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvases: HTMLCanvasElement[] = [];
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: (width / base.width) * dpr });
        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = '100%';
        canvas.style.display = 'block';
        canvas.className = 'paper-edge mb-4 bg-white';
        await page.render({ canvas, viewport }).promise;
        canvases.push(canvas);
        if (cancelled) break;
      }
      await task.destroy();
      if (!cancelled) el.replaceChildren(...canvases);
    };

    void render();
    return () => {
      cancelled = true;
    };
  }, [bytes]);

  return <div ref={host} className="w-full" />;
}

/** The PDF exactly as it will be downloaded. */
export function Preview({ profile, entry }: { profile: Profile; entry: Entry }) {
  const { bytes, busy, error } = usePdfBytes(profile, [entry]);
  return (
    <div className="mx-auto max-w-[860px]" aria-busy={busy}>
      {error && <p className="bg-brick-soft p-3 text-[14.5px] text-[#a5271a]">{error}</p>}
      {!bytes && !error && <div className="aspect-[1/1.414] bg-white p-10 text-[15px]">Menyusun PDF</div>}
      {bytes && <PdfPages bytes={bytes} />}
    </div>
  );
}
