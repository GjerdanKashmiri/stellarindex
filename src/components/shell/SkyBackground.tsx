/** Fixed sky layer behind every screen. The animated star trails replace this later. */
export function SkyBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-bg">
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 70% at 50% 120%, var(--glow), transparent 60%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, var(--veil))" }} />
    </div>
  );
}
