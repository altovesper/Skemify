/** Skemify mark: an S written across a certificate and the folder it goes into. Geometry comes from docs/brand/src/build.py. */
export function Mark({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M4 40c0-5 3-8 8-8h72c5 0 8 3 8 8v40H4z" fill="#159a57" />
      <path d="M18 10c0-4 2-6 6-6h48c4 0 6 2 6 6v50H18z" fill="#ffd0e0" />
      <path d="M4 56c0-5 3-7 7-7h74c4 0 7 2 7 7v28c0 5-3 8-8 8H12c-5 0-8-3-8-8z" fill="#2fc177" />
      <path d="M65 25c-3-7-9-10-17-10-10 0-17 5-17 14 0 10 8 13 17 16.500S65 53 65 63.500C65 73 58 79 48 79c-9 0-15-4-18-11" fill="none" stroke="#12281c" strokeWidth="12" />
    </svg>
  );
}
