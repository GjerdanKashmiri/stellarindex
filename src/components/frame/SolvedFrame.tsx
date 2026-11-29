import { useMemo } from "react";
import { solvedFrame } from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";

type FrameOpts = Parameters<typeof solvedFrame>[0];

/** Square M45 photo; all geometry comes from solvedFrame(). */
export function SolvedFrame({
  accent = "var(--accent)",
  radius = 12,
  ...o
}: FrameOpts & { accent?: string; radius?: number }) {
  const key = JSON.stringify(o);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const g = useMemo(() => solvedFrame(o), [key]);
  const nightVision = useStore((s) => s.prefs.nightVision);
  const S = g.size;
  const solved = g.mode === "solved";
  const scanning = g.mode === "scanning";
  const hudH = Math.max(24, Math.round(30 * (S / 640)));
  return (
    <div
      role="img"
      aria-label={g.aria}
      className="relative shrink-0 overflow-hidden"
      style={{ width: S, height: S, borderRadius: radius, background: g.background }}
    >
      {g.nebulae.map((n, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{ left: n.x, top: n.y, width: n.d, height: n.d, background: n.gradient }}
        />
      ))}
      {g.field.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: p.x - p.d / 2,
            top: p.y - p.d / 2,
            width: p.d,
            height: p.d,
            background: p.c,
            opacity: p.o,
          }}
        />
      ))}
      {g.named.map((n) => (
        <span
          key={n.name}
          className="absolute rounded-full"
          style={{
            left: n.cx - n.rad,
            top: n.cy - n.rad,
            width: n.rad * 2,
            height: n.rad * 2,
            background: "#F4F7FF",
            boxShadow: `0 0 ${n.glow}px ${n.rad * 0.4}px rgba(170,195,255,.45)`,
          }}
        />
      ))}
      {g.vignette && (
        <div className="absolute inset-0" style={{ background: g.vignetteGradient }} />
      )}
      {scanning && (
        <div
          className="si-sweep absolute inset-x-0"
          style={{
            height: "12%",
            opacity: 0.5,
            background: `linear-gradient(180deg, transparent, color-mix(in srgb, ${accent} 33%, transparent) 85%, ${accent})`,
          }}
        />
      )}
      <svg
        className="pointer-events-none absolute inset-0"
        width={S}
        height={S}
        viewBox={`0 0 ${S} ${S}`}
        aria-hidden
      >
        {scanning && (
          <>
            {g.detect.map((d, i) => (
              <rect
                key={i}
                x={d.x}
                y={d.y}
                width={d.w}
                height={d.w}
                fill="none"
                strokeWidth={1}
                opacity={0.7}
                style={{ stroke: accent }}
              />
            ))}
            <g className="si-pulse">
              {g.asterism.map((l, i) => (
                <line key={i} {...l} strokeWidth={1.2} style={{ stroke: accent }} />
              ))}
            </g>
          </>
        )}
        {solved && g.ring.show && (
          <circle
            cx={g.ring.cx}
            cy={g.ring.cy}
            r={g.ring.r}
            fill="none"
            strokeWidth={1.2}
            strokeDasharray="6 6"
            style={{ stroke: accent }}
          />
        )}
        {g.named
          .filter((n) => n.marker)
          .map((n) => (
            <g key={n.name} style={{ stroke: accent }} fill="none" strokeWidth={1}>
              <circle cx={n.cx} cy={n.cy} r={n.ring} />
              {n.lx1 !== n.lx2 && <line x1={n.lx1} y1={n.cy} x2={n.lx2} y2={n.cy} />}
            </g>
          ))}
      </svg>
      {g.named
        .filter((n) => n.label)
        .map((n) => (
          <span
            key={n.name}
            className="absolute whitespace-nowrap"
            style={{
              left: n.textX,
              top: n.textY,
              fontSize: g.fs,
              lineHeight: 1,
              color: "#E8EEFF",
              textShadow: "0 1px 2px #000",
            }}
          >
            {n.name}
            {n.showMag && <span className="font-mono opacity-60"> {n.mag}</span>}
          </span>
        ))}
      {g.ring.badgeShow && (
        <span
          className="absolute font-semibold whitespace-nowrap"
          style={{
            left: g.ring.badgeX,
            top: g.ring.badgeY,
            transform: "translate(-50%, -50%)",
            background: accent,
            color: "var(--accent-ink)",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: g.fs,
          }}
        >
          {g.ring.badge}
        </span>
      )}
      {g.hud.show && (
        <div
          className={
            "absolute inset-x-0 bottom-0 flex gap-x-2 px-2.5 pb-1.5 font-mono " +
            (g.hud.stacked ? "flex-col justify-end leading-tight" : "items-end justify-between")
          }
          style={{
            height: hudH * (g.hud.stacked ? 2.2 : 1.6),
            fontSize: Math.max(9, g.fs - 1),
            color: "#E8EEFF",
            background: "linear-gradient(180deg, transparent, rgba(0,0,0,.78))",
          }}
        >
          <span className={g.hud.stacked ? "" : "truncate"}>{g.hud.left}</span>
          <span className="shrink-0">{g.hud.right}</span>
        </div>
      )}
      {nightVision && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "#ff2a1a", opacity: 0.85, mixBlendMode: "multiply" }}
        />
      )}
    </div>
  );
}
