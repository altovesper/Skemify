/** Skemify mark: a certificate and a folder that meet to form an S. Geometry comes from docs/brand/src/build.py. */
export function Mark({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M70 4H38a28 28 0 0 0 0 56h12L62 36H38a4 4 0 0 1 0-8h40a8 8 0 0 0 8-8z" fill="#ff94bd" />
      <path d="M70 4l16 16H76a6 6 0 0 1-6-6z" fill="#e85f95" />
      <path d="M10 70a6 6 0 0 1 6-6h12c3 0 4 1 6 4h24a4 4 0 0 0 0-8H40l12-24h6a28 28 0 0 1 0 56H18a8 8 0 0 1-8-8z" fill="#2fc177" />
    </svg>
  );
}
