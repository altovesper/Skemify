import { useState } from 'react';
import { CATALOG, LINK, TARGET_SKEM } from '@/domain/catalog';
import { fmtKredit } from '@/domain/progress';
import { nilaiOf } from '@/domain/nilai';

const WAJIB = CATALOG.filter((c) => c.kredit != null);
const SISA = Math.round((TARGET_SKEM - WAJIB.reduce((a, c) => a + (c.kredit ?? 0), 0)) * 1000) / 1000;

const CHOICES = [
  { tingkat: 'Kampus', peran: 'Peserta Daring', text: 'Peserta daring seminar tingkat kampus' },
  { tingkat: 'Kampus', peran: 'Peserta Luring', text: 'Peserta luring seminar tingkat kampus' },
  { tingkat: 'Regional', peran: 'Peserta Luring', text: 'Peserta luring seminar tingkat regional' },
  { tingkat: 'Internasional', peran: 'Peserta Luring', text: 'Peserta luring seminar internasional' },
].map((c) => ({ ...c, nilai: nilaiOf('pen-seminar', c.tingkat, c.peran) ?? 0 }));

const COLUMNS = ['nama', 'NRP', 'prodi', 'departemen'];

/** One small sheet per form that has to be made. The four dark lines are identical on every sheet. */
export function FormCount() {
  const [i, setI] = useState(0);
  const { nilai } = CHOICES[i];
  const total = WAJIB.length + Math.ceil(SISA / nilai - 1e-9);

  return (
    <div className="count">
      <div>
        <h2>Lulus butuh {fmtKredit(TARGET_SKEM)} SKEM. Satu seminar kampus bernilai {fmtKredit(CHOICES[0].nilai)}.</h2>
        <p className="lp-lead">Lima kegiatan wajib memberi {fmtKredit(TARGET_SKEM - SISA)}. Sisa {fmtKredit(SISA)} dikumpulkan dari kegiatan lain, dan setiap kegiatan punya formulirnya sendiri. Pilih kegiatan yang paling sering kamu ikuti.</p>
        <fieldset className="pick">
          <legend className="sr-only">Nilai per kegiatan</legend>
          {CHOICES.map((c, n) => (
            <label key={c.text}>
              <input type="radio" name="nilai" checked={n === i} onChange={() => setI(n)} />
              <b>{fmtKredit(c.nilai)}</b>
              <span>{c.text}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div>
        <p className="count-out" aria-live="polite">{total} <span>formulir</span></p>
        <p className="lp-lead">Empat baris yang gelap sama di semua lembar: {COLUMNS.join(', ')}. Tanpa profil, baris itu diketik <strong>{total * COLUMNS.length} kali</strong>.</p>
        <div className="minis" aria-hidden="true">
          {Array.from({ length: total }, (_, n) => (
            <svg key={n} viewBox="0 0 40 54" className={`mini ${n < WAJIB.length ? 'mini-req' : ''}`}>
              {[9, 14, 19, 24].map((y, k) => <rect key={y} x="6" y={y} width={[26, 17, 22, 28][k]} height="2.6" />)}
              {[33, 38, 43].map((y, k) => <rect key={y} x="6" y={y} width={12 + ((n * 7 + k * 11) % 16)} height="2.6" />)}
            </svg>
          ))}
        </div>
        <p className="source">Lembar kuning adalah kegiatan wajib. Nilai diambil dari Lampiran 2 <a href={LINK.pedoman} target="_blank" rel="noreferrer">Pedoman Pelaksanaan SKEM PENS</a>, 2 Juni 2026, program reguler.</p>
      </div>
    </div>
  );
}
