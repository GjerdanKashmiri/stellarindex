import { SI_PALS } from "@/lib/stellarindex-logic";
import { PALETTES, useStore, type Palette } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAMES: Record<Palette, keyof typeof SI_PALS> = {
  "polar-night": "Polar Night",
  "violet-horizon": "Violet Horizon",
  "teal-meridian": "Teal Meridian",
  "observatory-amber": "Observatory Amber",
};

/** The palette swatches, shared by the avatar menu and the demo panel. */
export function PalettePicker() {
  const { palette, nightVision } = useStore((s) => s.prefs);
  const setPalette = useStore((s) => s.setPalette);
  return (
    <div role="radiogroup" aria-label="Palette" className="flex flex-col gap-1">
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
  );
}
