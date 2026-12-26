import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

interface Sample {
  file: string;
  judul: string;
  peran: string;
  tanggal: string;
  platform: string;
  penyelenggara: string;
}

/** Fictional certificates. The wording follows what the text reader looks for, so they go through the same intake as real files. */
const SAMPLES: Sample[] = [
  { file: 'Webinar Keamanan Siber', judul: 'Webinar Keamanan Siber', peran: 'Peserta Daring', tanggal: '12 Mei 2026', platform: 'Zoom Meeting', penyelenggara: 'Komunitas Jaga Data' },
  { file: 'Workshop Dasar Antarmuka', judul: 'Workshop Dasar Antarmuka', peran: 'Peserta Luring', tanggal: '6-7 Juni 2026', platform: 'Aula Gedung D4', penyelenggara: 'Kelompok Studi Layar' },
  { file: 'Seminar Robot Pertanian', judul: 'Seminar Robot Pertanian', peran: 'Peserta Luring', tanggal: '18 Juli 2026', platform: 'Auditorium', penyelenggara: 'Forum Robotika Tani' },
];

export async function sampleCertificates(): Promise<File[]> {
  return Promise.all(
    SAMPLES.map(async (s) => {
      const doc = await PDFDocument.create();
      const page = doc.addPage([842, 595]);
      const [bold, body] = await Promise.all([doc.embedFont(StandardFonts.HelveticaBold), doc.embedFont(StandardFonts.Helvetica)]);
      const ink = rgb(0.11, 0.12, 0.29);
      page.drawRectangle({ x: 24, y: 24, width: 794, height: 547, borderColor: ink, borderWidth: 3 });
      page.drawRectangle({ x: 34, y: 34, width: 774, height: 527, borderColor: ink, borderWidth: 0.8 });
      const line = (text: string, y: number, size: number, font = body) =>
        page.drawText(text, { x: (842 - font.widthOfTextAtSize(text, size)) / 2, y, size, font, color: ink });
      line('SERTIFIKAT', 470, 44, bold);
      line('Contoh untuk mencoba Skemify', 440, 13);
      line(`diberikan sebagai ${s.peran} tingkat kampus pada`, 375, 16);
      line(s.judul, 325, 34, bold);
      line(`Tanggal: ${s.tanggal}`, 250, 16);
      line(`Tempat: ${s.platform}`, 222, 16);
      line(`Penyelenggara: ${s.penyelenggara}`, 194, 16);
      const bytes = await doc.save();
      return new File([bytes as BlobPart], `${s.file}.pdf`, { type: 'application/pdf' });
    }),
  );
}
