/** Skemify mark. Geometry comes from docs/brand/src/build.py. */
export function Mark({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M28 44H90V91H28Z" fill="#9CC9EE" />
      <path d="M12 24H84V62H12Z" fill="#F7A9BE" />
      <path d="M6 5H68V34H6Z" fill="#FFDD55" />
      <path d="M61 19.5H26V48H70V76.5H35" fill="none" stroke="#1C1F4A" strokeWidth="12" />
    </svg>
  );
}
