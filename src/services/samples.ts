import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { CONTOH, type Contoh } from '@/domain/contoh';

const hex = (h: string) => rgb(...([1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number]));

async function certificate(s: Contoh): Promise<File> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([842, 595]);
  const [bold, body] = await Promise.all([doc.embedFont(StandardFonts.HelveticaBold), doc.embedFont(StandardFonts.Helvetica)]);
  const ink = rgb(0.07, 0.16, 0.11);
  const [paper, band, seal] = s.warna.map(hex);
  page.drawRectangle({ x: 0, y: 0, width: 842, height: 595, color: paper });
  page.drawRectangle({ x: 0, y: 0, width: 46, height: 595, color: band });
  page.drawRectangle({ x: 0, y: 0, width: 842, height: 22, color: band });
  page.drawSvgPath('M0 0 L40 0 L40 92 L20 74 L0 92 Z', { x: 716, y: 170, color: band });
  page.drawCircle({ x: 736, y: 178, size: 48, color: seal });
  page.drawCircle({ x: 736, y: 178, size: 34, color: paper });
  const line = (text: string, y: number, size: number, font = body) => page.drawText(text, { x: 96, y, size, font, color: ink });
  line('SERTIFIKAT', 466, 52, bold);
  line('Contoh untuk mencoba Skemify', 434, 14);
  line(`diberikan sebagai ${s.peran} tingkat kampus pada`, 356, 18);
  line(s.judul, 306, 40, bold);
  line(`Tanggal: ${s.tanggal}`, 206, 18);
  line(`Tempat: ${s.tempat}`, 176, 18);
  line(`Penyelenggara: ${s.penyelenggara}`, 146, 18);
  return new File([(await doc.save()) as BlobPart], `${s.file}.pdf`, { type: 'application/pdf' });
}

/** All samples, or only the one that was picked. */
export const sampleCertificates = (only?: number): Promise<File[]> => Promise.all((only == null ? CONTOH : [CONTOH[only]]).map(certificate));
