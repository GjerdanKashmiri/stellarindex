import { Star, X } from "lucide-react";
import { SESSIONS_COPY as C, sessionRows } from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { usePending } from "@/hooks/ui-hooks";

export function SessionsList({ onClose, sheet }: { onClose?: () => void; sheet?: boolean }) {
  const { favs, sessionsTab: tab, visibility } = useStore((s) => s.session);
  const setTab = useStore((s) => s.setSessionsTab);
  const toggleFav = useStore((s) => s.toggleFav);
  const pending = usePending();
  const all = sessionRows("all", favs, visibility, pending);
  const rows = tab === "all" ? all : all.filter((r) => r.fav);
  const favCount = all.filter((r) => r.fav).length;
  const tabs = [
    { id: "all" as const, label: `${C.all} · ${all.length}` },
    { id: "fav" as const, label: `${C.fav} · ${favCount}` },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-[18px] font-medium">{C.title}</h2>
        {onClose && (
          <button
            aria-label="Close sessions"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-full border border-line2 text-muted hover:text-text"
          >
            <X size={16} strokeWidth={1.8} />
          </button>
        )}
      </div>
      <div role="tablist" aria-label="Sessions" className="mt-3 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "inline-flex h-9 items-center rounded-full border px-3.5 text-[13px] transition",
              sheet && "flex-1 justify-center",
              tab === t.id
                ? "border-accent bg-accent-soft text-text"
                : "border-line text-muted hover:text-text",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <label className="mt-3 block">
        <span className="sr-only">{C.search}</span>
        <input
          type="search"
          placeholder={C.search}
          className="h-10 w-full rounded-full border border-line2 bg-raised px-4 text-[13px] text-text placeholder:text-faint"
        />
      </label>
      <p className="mt-3 text-[11px] tracking-wide text-muted uppercase">{C.order}</p>
      <ul className="mt-2 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pb-1">
        {rows.length === 0 && (
          <li className="py-6 text-center text-[13px] text-muted">{C.emptyFav}</li>
        )}
        {rows.map((r) => (
          <li
            key={r.id}
            data-testid="session-row"
            className={cn(
              "grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border p-2.5",
              r.challenge && "nebula",
              r.active ? "border-accent" : "border-line",
              !r.challenge && "bg-panel",
            )}
          >
            <div className="flex h-[52px] flex-col items-center justify-center rounded-xl bg-chip">
              <span className="font-display text-[17px] leading-none">{r.day}</span>
              <span className="mt-1 text-[10px] text-muted uppercase">{r.mon}</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold">{r.title}</p>
              <p className="truncate text-[12px] text-muted">
                <span className="font-mono text-accent">{r.target}</span> · {r.gear}
                {r.tags}
              </p>
              {r.challenge && (
                <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold">
                  <Star size={11} strokeWidth={2} className="text-accent" /> {r.challenge}
                </p>
              )}
              {r.active && <p className="mt-0.5 text-[11px] text-good">{C.inProgress}</p>}
            </div>
            <button
              aria-pressed={r.fav}
              aria-label={r.fav ? C.removeFav : C.addFav}
              onClick={() => toggleFav(r.id)}
              className={cn(
                "flex size-10 items-center justify-center rounded-full",
                r.fav ? "text-warn" : "text-muted hover:text-text",
              )}
            >
              <Star size={18} strokeWidth={1.8} fill={r.fav ? "currentColor" : "none"} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
