import { getCatalog } from './catalog';

export interface Rupa {
  /** folder colour */
  map: string;
  /** back of the folder, one step darker */
  tua: string;
  /** page tint behind a form of this kind */
  muda: string;
  pendek: string;
}

/** One folder colour per kind of activity, the same in the list, the form, the pile, and the value table. */
const RUPA: Record<string, Rupa> = {
  pkkmb: { map: '#6cb2ff', tua: '#3f8fe6', muda: '#e2f0ff', pendek: 'PKKMB' },
  opp: { map: '#6cb2ff', tua: '#3f8fe6', muda: '#e2f0ff', pendek: 'OPP' },
  'lkmm-pratd': { map: '#6cb2ff', tua: '#3f8fe6', muda: '#e2f0ff', pendek: 'LKMM Pra-TD' },
  'lkmm-td': { map: '#6cb2ff', tua: '#3f8fe6', muda: '#e2f0ff', pendek: 'LKMM TD' },
  mentoring: { map: '#2fc177', tua: '#159a57', muda: '#def6e8', pendek: 'Mentoring' },
  organisasi: { map: '#ffc93a', tua: '#eba90c', muda: '#fff3cf', pendek: 'Organisasi' },
  penalaran: { map: '#ff94bd', tua: '#ee6a9c', muda: '#ffe6ef', pendek: 'Seminar, lomba' },
  'minat-bakat': { map: '#ff9459', tua: '#ea7029', muda: '#ffe9dc', pendek: 'Minat dan bakat' },
  lainnya: { map: '#c0b2fa', tua: '#9b88ea', muda: '#eeeafe', pendek: 'Lainnya' },
};

export const rupaOf = (kategori: string): Rupa => RUPA[getCatalog(kategori).id] ?? RUPA.lainnya;
export const WAJIB = ['pkkmb', 'opp', 'lkmm-pratd', 'lkmm-td', 'mentoring'];
