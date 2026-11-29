import { useEffect, useRef, useState } from "react";
import { RAIL_FOOTER, SI_PALS } from "@/lib/stellarindex-logic";
import { PALETTES, useStore, type Palette } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAMES: Record<Palette, keyof typeof SI_PALS> = {
  "polar-night": "Polar Night",
  "violet-horizon": "Violet Horizon",
  "teal-meridian": "Teal Meridian",
  "observatory-amber": "Observatory Amber",
};

export function AvatarMenu({ placement }: { placement: "rail" | "header" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { palette, nightVision } = useStore((s) => s.prefs);
  const setPalette = useStore((s) => s.setPalette);
  const avatar = RAIL_FOOTER.find((f) => f.id === "avatar");

  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        aria-label={`${avatar?.title ?? "Account"} · palette`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center justify-center rounded-full bg-accent-soft text-[13px] font-semibold text-accent",
          placement === "rail" ? "size-9" : "size-11",
        )}
      >
        {avatar?.label}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Profile and palette"
          className={cn(
            "si-fade absolute z-50 w-64 rounded-2xl border border-line2 bg-solid p-4 shadow-2xl",
            placement === "rail" ? "bottom-0 left-full ml-3" : "top-full right-0 mt-2",
          )}
        >
          <p className="text-[13px] font-semibold">{avatar?.title}</p>
          <p className="text-[12px] text-muted">Belgrade · Bortle 4</p>
          <p id="palette-label" className="mt-4 mb-2 text-[12px] font-semibold text-muted">
            Palette
          </p>
          <div role="radiogroup" aria-labelledby="palette-label" className="flex flex-col gap-1">
            {PALETTES.map((p) => {
              const pal = SI_PALS[NAMES[p]];
              return (
                <button
                  key={p}
                  role="radio"
                  aria-checked={palette === p}
                  disabled={nightVision}
                  onClick={() => setPalette(p)}
                  className={cn(
                    "flex min-h-10 items-center gap-2.5 rounded-xl px-2 text-left text-[13px] transition disabled:opacity-50",
                    palette === p ? "bg-accent-soft" : "hover:bg-raised",
                  )}
                >
                  <span
                    className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line2"
                    style={{ background: pal.bg }}
                  >
                    <span className="size-2 rounded-full" style={{ background: pal.accent }} />
                  </span>
                  {NAMES[p]}
                </button>
              );
            })}
          </div>
          {nightVision && (
            <p className="mt-3 text-[12px] text-muted">
              Night vision is on — palettes return when you turn it off.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
