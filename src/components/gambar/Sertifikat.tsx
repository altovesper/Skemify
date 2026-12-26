import type { Contoh } from '@/domain/contoh';

/** The same layout as the sample PDFs in services/samples.ts. */
export function Sertifikat({ c, className = '' }: { c: Contoh; className?: string }) {
  const [paper, band, seal] = c.warna;
  return (
    <svg viewBox="0 0 842 595" className={className} aria-hidden="true" fontFamily="var(--font-sans)" fill="#12281c">
      <rect width="842" height="595" rx="14" fill={paper} />
      <path d="M14 0h32v573h796v8c0 8-6 14-14 14H14c-8 0-14-6-14-14V14C0 6 6 0 14 0z" fill={band} />
      <path d="M716 425h40v92l-20-18-20 18z" fill={band} />
      <circle cx="736" cy="417" r="48" fill={seal} />
      <circle cx="736" cy="417" r="34" fill={paper} />
      <text x="96" y="129" fontSize="56" fontWeight="800">SERTIFIKAT</text>
      <text x="96" y="239" fontSize="19">diberikan sebagai {c.peran} pada</text>
      <text x="96" y="289" fontSize="42" fontWeight="800">{c.judul}</text>
      <text x="96" y="389" fontSize="20">Tanggal: {c.tanggal}</text>
      <text x="96" y="419" fontSize="20">Tempat: {c.tempat}</text>
      <text x="96" y="449" fontSize="20">Penyelenggara: {c.penyelenggara}</text>
    </svg>
  );
}
