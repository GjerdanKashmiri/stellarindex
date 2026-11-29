import { useEffect, useRef } from "react";
import { rotationSeconds, siderealFraction } from "@/lib/stellarindex-logic";
import { getTrailGeometry } from "./starTrailsGeometry";

/** Fixed sky layer behind every screen: long-exposure star trails turning around the pole. */
export function SkyBackground({ speed = 1200 }: { speed?: number }) {
  const layer = useRef<HTMLDivElement>(null);
  const duration = rotationSeconds(speed);
  const { paths } = getTrailGeometry();

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const sync = () => {
      if (document.hidden) {
        el.style.animationPlayState = "paused";
        return;
      }
      // Restart so the new negative delay takes effect at the current sidereal angle.
      el.style.animationName = "none";
      void el.offsetWidth;
      el.style.setProperty("--trails-delay", `${-(siderealFraction() * duration)}s`);
      el.style.animationName = "";
      el.style.animationPlayState = "";
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [duration]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div
        ref={layer}
        className="si-trails-layer absolute"
        style={{
          left: "calc(82% - 1600px)",
          top: -1560,
          width: 3200,
          height: 3200,
          ["--trails-duration" as string]: `${duration}s`,
        }}
      >
        <svg width="3200" height="3200" viewBox="0 0 3200 3200" fill="none" focusable="false">
          {paths.map((p) => (
            <path
              key={p.key}
              d={p.d}
              stroke={`var(--trail-${p.col + 1})`}
              strokeWidth={p.width}
              strokeOpacity={p.opacity}
              strokeLinecap={p.head ? "round" : "butt"}
            />
          ))}
        </svg>
      </div>
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(120% 70% at 50% 120%, var(--glow), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, transparent, var(--veil))" }}
      />
    </div>
  );
}
