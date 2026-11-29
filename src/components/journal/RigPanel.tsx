import { useRef, useState } from "react";
import { ChevronDown, Plus, X } from "lucide-react";
import {
  GEAR_CATS,
  categorySummary,
  gearCategory,
  opticsFor,
  rigName,
  selectedCount,
} from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useEscClose } from "@/hooks/ui-hooks";

export function RigGrid() {
  const { rigs, inSession, activeRig } = useStore((s) => s.rigs);
  const setActive = useStore((s) => s.setActiveRig);
  const remove = useStore((s) => s.removeFromSession);
  const add = useStore((s) => s.addToSession);
  const newRig = useStore((s) => s.newRig);
  const [menu, setMenu] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useEscClose(menu, () => setMenu(false), addRef);
  const saved = Object.keys(rigs).filter((k) => !inSession.includes(k));

  const onKey = (e: React.KeyboardEvent) => {
    const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"];
    if (!keys.includes(e.key)) return;
    const btns = Array.from(
      gridRef.current?.querySelectorAll<HTMLElement>("[data-rig-card]") ?? [],
    );
    const i = btns.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    const step =
      e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? 2 : -2;
    btns[Math.max(0, Math.min(btns.length - 1, i + step))]?.focus();
  };

  return (
    <div>
      <p className="text-[15px] font-semibold">Rigs tonight</p>
      <div ref={gridRef} onKeyDown={onKey} className="mt-3 grid grid-cols-2 gap-2.5">
        {inSession.map((id) => {
          const rig = rigs[id];
          if (!rig) return null;
          const on = id === activeRig;
          return (
            <div key={id} className="relative">
              <button
                data-rig-card
                aria-pressed={on}
                onClick={() => setActive(id)}
                className={cn(
                  "flex min-h-[84px] w-full flex-col items-start gap-2 rounded-2xl border p-3 pr-9 text-left transition",
                  on ? "border-accent bg-accent-soft" : "border-line bg-panel hover:bg-raised",
                )}
              >
                <span className="flex size-[26px] items-center justify-center rounded-full bg-chip text-[12px] font-semibold text-accent">
                  {id}
                </span>
                <span className="text-[13px] leading-snug font-semibold">
                  <span className="sr-only">Rig {id}: </span>
                  {rigName(rig)}
                </span>
              </button>
              {inSession.length > 1 && (
                <button
                  aria-label={`Remove Rig ${id} from this session (stays in your rigs)`}
                  onClick={() => remove(id)}
                  className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full border border-line2 bg-raised text-muted hover:text-text"
                >
                  <X size={13} strokeWidth={2} />
                </button>
              )}
            </div>
          );
        })}
        <button
          ref={addRef}
          data-rig-card
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
          className="flex min-h-[84px] items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line2 text-[13px] text-muted hover:text-text"
        >
          <Plus size={15} strokeWidth={1.8} /> Add rig
        </button>
      </div>
      {menu && (
        <div
          role="menu"
          aria-label="Add rig"
          className="mt-2.5 overflow-hidden rounded-2xl border border-line2 bg-solid"
        >
          {saved.length === 0 ? (
            <p className="px-3.5 py-3 text-[13px] text-muted">
              All your saved rigs are already here.
            </p>
          ) : (
            saved.map((id) => (
              <button
                key={id}
                role="menuitem"
                onClick={() => {
                  add(id);
                  setMenu(false);
                }}
                className="flex min-h-11 w-full items-center gap-2.5 px-3.5 text-left text-[13px] hover:bg-raised"
              >
                <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-chip text-[11px] font-semibold text-accent">
                  {id}
                </span>
                <span className="min-w-0 truncate">{rigName(rigs[id]!)}</span>
              </button>
            ))
          )}
          <button
            role="menuitem"
            onClick={() => {
              newRig();
              setMenu(false);
            }}
            className="flex min-h-11 w-full items-center gap-2 border-t border-line px-3.5 text-left text-[13px] font-semibold text-accent hover:bg-raised"
          >
            <Plus size={15} strokeWidth={1.8} /> New rig
          </button>
        </div>
      )}
    </div>
  );
}

export function GearList({ mobile }: { mobile?: boolean }) {
  const { rigs, activeRig, open } = useStore((s) => s.rigs);
  const toggleCat = useStore((s) => s.toggleCat);
  const toggleGear = useStore((s) => s.toggleRigGear);
  const rig = rigs[activeRig];
  if (!rig) return null;
  return (
    <div>
      <p className="text-[15px] font-semibold">
        Rig {activeRig} gear · {selectedCount(rig)} selected
      </p>
      <div
        className={cn(
          "mt-3 flex flex-col gap-2",
          mobile && "rounded-[18px] border border-line bg-panel p-2",
        )}
      >
        {GEAR_CATS.map((cat) => {
          const sum = categorySummary(rig, cat);
          const isOpen = open.includes(cat);
          return (
            <div
              key={cat}
              className={cn(
                "rounded-xl border",
                sum.hasChoice ? "border-line2" : "border-line",
                !mobile && "bg-panel",
              )}
            >
              <button
                aria-expanded={isOpen}
                onClick={() => toggleCat(cat)}
                className="grid min-h-12 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 text-left"
              >
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold">{sum.label}</span>
                  <span
                    className={cn(
                      "block truncate text-[12px]",
                      sum.hasChoice ? "text-accent" : "text-muted",
                    )}
                  >
                    {sum.summary}
                  </span>
                </span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.8}
                  className={cn("text-muted transition", isOpen && "rotate-180")}
                />
              </button>
              {isOpen && (
                <div className="flex flex-col gap-1.5 px-2 pb-2">
                  {gearCategory(cat).items.map((it) => {
                    const on = rig[cat].includes(it.id);
                    return (
                      <button
                        key={it.id}
                        role={sum.single ? "radio" : "checkbox"}
                        aria-checked={on}
                        onClick={() => toggleGear(cat, it.id)}
                        className={cn(
                          "flex min-h-11 items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-left",
                          on
                            ? "border-accent bg-accent-soft"
                            : "border-transparent hover:bg-raised",
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center border",
                            sum.single ? "rounded-full" : "rounded-[4px]",
                            on ? "border-accent" : "border-line2",
                          )}
                        >
                          {on && (
                            <span
                              className={cn(
                                "size-2 bg-accent",
                                sum.single ? "rounded-full" : "rounded-[2px]",
                              )}
                            />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px]">{it.name}</span>
                          {!mobile && (
                            <span className="block font-mono text-[11px] text-muted">
                              {it.spec}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    onClick={() => {}}
                    className="mt-0.5 h-10 rounded-lg border border-dashed border-line2 text-[12px] text-muted hover:text-text"
                  >
                    Add to inventory
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OpticsCard() {
  const rig = useStore((s) => s.rigs.rigs[s.rigs.activeRig]);
  if (!rig) return null;
  const o = opticsFor(rig);
  return (
    <section aria-label="Optical train" className="border-t border-line bg-raised px-4 py-3.5">
      <p className="text-[11px] font-semibold tracking-wide text-accent uppercase">{o.mode}</p>
      <p className="mt-1 text-[13px] font-semibold">{o.train}</p>
      <p className="mt-0.5 font-mono text-[12px] text-muted">{o.stats}</p>
    </section>
  );
}
