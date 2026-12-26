import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ROSETTE } from './rosette';

const ROWS = [
  { label: 'Nama Kegiatan', src: 'Webinar Keamanan Siber', value: 'Webinar Keamanan Siber', say: 'Judul dibaca dari nama berkas dan baris judul.' },
  { label: 'Tanggal', src: '12 Mei 2026', value: '12 Mei 2026', say: 'Hanya ada satu tanggal di sertifikat ini, jadi langsung dipakai. Kalau ada beberapa, kamu yang memilih.' },
  { label: 'Lokasi / Platform', src: 'Zoom Meeting', value: 'Zoom Meeting', say: 'Isi baris "Tempat" masuk ke kolom lokasi.' },
  { label: 'Penyelenggara', src: 'Komunitas Jaga Data', value: 'Komunitas Jaga Data', say: 'Nama setelah kata "Penyelenggara" masuk ke kolomnya.' },
];
const DONE = ROWS.length;

interface Move { x0: number; y0: number; x1: number; y1: number }

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function CertificateWalk({ nama, nrp }: { nama: string; nrp: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(1.5);
  const [playing, setPlaying] = useState(false);
  const [moves, setMoves] = useState<Move[]>([]);

  useLayoutEffect(() => {
    const el = host.current;
    if (!el) return;
    const measure = () => {
      const o = el.getBoundingClientRect();
      setMoves(ROWS.map((_, i) => {
        const a = el.querySelector(`[data-src="${i}"]`)!.getBoundingClientRect();
        const b = el.querySelector(`[data-dst="${i}"]`)!.getBoundingClientRect();
        return { x0: a.left - o.left, y0: a.top - o.top, x1: b.left - o.left, y1: b.top - o.top + 8 };
      }));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    void document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (calm()) {
      setT(DONE);
      setPlaying(false);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1500;
      last = now;
      setT((v) => Math.min(DONE, v + dt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  useEffect(() => {
    if (t >= DONE) setPlaying(false);
  }, [t]);

  const i = Math.min(DONE - 1, Math.floor(t));
  const f = t - i;
  const m = moves[i];
  const flying = t < DONE && f > 0.12 && f < 0.95 && m && !calm();
  const k = Math.min(1, Math.max(0, (f - 0.12) / 0.83));
  const e = k * k * (3 - 2 * k);

  const src = (n: number, tag = '') => (
    <span data-src={n} className={`src src-${n} ${t < DONE && n === i && f > 0 ? 'on' : ''}`}>{tag}{ROWS[n].src}</span>
  );

  return (
    <>
      <div className="walk" ref={host}>
        <div className="cert">
          <svg viewBox="0 0 300 300" aria-hidden="true"><path d={ROSETTE} strokeWidth="0.7" /></svg>
          <strong>SERTIFIKAT</strong>
          <span>diberikan sebagai peserta daring pada</span>
          {src(0)}
          {src(1, 'Tanggal: ')}
          {src(2, 'Tempat: ')}
          {src(3, 'Penyelenggara: ')}
        </div>
        <div className="form-grid">
          <div className="form-row"><span>Nama Lengkap</span><span className="typed">{nama || 'dari profilmu'}</span></div>
          <div className="form-row"><span>NRP</span><span className="typed">{nrp || 'dari profilmu'}</span></div>
          {ROWS.map((r, n) => (
            <div key={r.label} className="form-row">
              <span>{r.label}</span>
              <span className="slot" data-dst={n}><span className="typed" style={{ opacity: t >= n + 0.95 ? 1 : 0 }}>{r.value}</span></span>
            </div>
          ))}
        </div>
        {flying && (
          <span className="fly typed" aria-hidden="true" style={{ transform: `translate(${m.x0 + (m.x1 - m.x0) * e}px, ${m.y0 + (m.y1 - m.y0) * e - Math.sin(e * Math.PI) * 26}px)` }}>
            {ROWS[i].src}
          </span>
        )}
      </div>
      <div className="scrub">
        <button
          type="button"
          className="lp-btn"
          onClick={() => {
            if (!playing && t >= DONE) setT(0);
            setPlaying(!playing);
          }}
        >
          {playing ? 'Jeda' : t >= DONE ? 'Putar ulang' : 'Putar'}
        </button>
        <input type="range" min={0} max={DONE} step={0.01} value={t} aria-label="Kemajuan pengisian" aria-valuetext={`${Math.floor(t + 0.05)} dari ${DONE} kolom terisi`} onChange={(ev) => { setPlaying(false); setT(Number(ev.target.value)); }} />
        <output>{t >= DONE ? 'Semua kolom terisi. Sekarang giliranmu memeriksa sebelum dicetak.' : ROWS[i].say}</output>
      </div>
    </>
  );
}
