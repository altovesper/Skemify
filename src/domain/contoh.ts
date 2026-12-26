export interface Contoh {
  file: string;
  judul: string;
  peran: string;
  tanggal: string;
  tempat: string;
  penyelenggara: string;
  /** paper, band, seal */
  warna: [string, string, string];
}

/** Fictional certificates. The wording follows what the text reader looks for, so they go through the same intake as real files. */
export const CONTOH: Contoh[] = [
  { file: 'Webinar Keamanan Siber', judul: 'Webinar Keamanan Siber', peran: 'Peserta Daring', tanggal: '12 Mei 2026', tempat: 'Zoom Meeting', penyelenggara: 'Komunitas Jaga Data', warna: ['#ffffff', '#6cb2ff', '#ffc93a'] },
  { file: 'Workshop Dasar Antarmuka', judul: 'Workshop Dasar Antarmuka', peran: 'Peserta Luring', tanggal: '6-7 Juni 2026', tempat: 'Aula Gedung D4', penyelenggara: 'Kelompok Studi Layar', warna: ['#fff3cf', '#ff9459', '#ff5f96'] },
  { file: 'Seminar Robot Pertanian', judul: 'Seminar Robot Pertanian', peran: 'Peserta Luring', tanggal: '18 Juli 2026', tempat: 'Auditorium', penyelenggara: 'Forum Robotika Tani', warna: ['#eeeafe', '#9b88ea', '#2fc177'] },
];
