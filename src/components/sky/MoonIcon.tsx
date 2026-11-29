export function MoonIcon({ path, size }: { path: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden className="shrink-0">
      <circle cx="8" cy="8" r="6.5" fill="var(--moon-dark)" />
      {path && <path d={path} fill="var(--moon-lit)" />}
    </svg>
  );
}
