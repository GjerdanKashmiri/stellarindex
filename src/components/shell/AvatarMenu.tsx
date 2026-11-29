import { useEffect, useRef, useState } from "react";
import { RAIL_FOOTER } from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { PalettePicker } from "./PalettePicker";
import { cn } from "@/lib/utils";

export function AvatarMenu({ placement }: { placement: "rail" | "header" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const nightVision = useStore((s) => s.prefs.nightVision);
  const setDemoOpen = useStore((s) => s.setDemoOpen);
  const taps = useRef<number[]>([]);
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
        onClick={() => {
          // Five quick taps on the phone avatar open the hidden demo controls.
          const now = Date.now();
          taps.current = [...taps.current.filter((t) => now - t < 2500), now];
          if (placement === "header" && taps.current.length >= 5) {
            taps.current = [];
            setOpen(false);
            setDemoOpen(true);
            return;
          }
          setOpen((o) => !o);
        }}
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
          <p className="mt-4 mb-2 text-[12px] font-semibold text-muted">Palette</p>
          <PalettePicker />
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
