import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  SI_MONTHS,
  WEEKDAYS_SHORT,
  calendarMonth,
  cellStyle,
  key as dayKey,
  type CalendarCell,
} from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { MoonIcon } from "./MoonIcon";
import { tv } from "./tone";

type Day = Extract<CalendarCell, { blank: false }>;

const roundBtn =
  "flex size-11 shrink-0 items-center justify-center rounded-full border border-line2 bg-raised text-text transition hover:brightness-125 disabled:cursor-default disabled:text-faint disabled:hover:brightness-100";

export function Calendar({
  compact,
  selected,
  onPick,
  onToday,
}: {
  compact?: boolean;
  selected: string;
  onPick: (k: string) => void;
  onToday: () => void;
}) {
  const monthIndex = useStore((s) => s.ui.monthIndex);
  const setUi = useStore((s) => s.setUi);
  const cal = calendarMonth(monthIndex, selected);
  const days = cal.cells.filter((c): c is Day => !c.blank);
  const [focusKey, setFocusKey] = useState("");
  const pending = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const tabKey =
    days.find((d) => d.key === focusKey)?.key ??
    days.find((d) => d.isSelected)?.key ??
    days.find((d) => d.isToday)?.key ??
    days[0]?.key;

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day-key="${focusKey}"]`)?.focus();
  }, [focusKey, monthIndex]);

  const moveTo = (t: Date) => {
    const mi = SI_MONTHS.findIndex((M) => M.y === t.getUTCFullYear() && M.m === t.getUTCMonth());
    if (mi < 0) return;
    pending.current = true;
    setUi({ monthIndex: mi });
    setFocusKey(dayKey(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()));
  };

  const onKey = (e: KeyboardEvent, d: Day) => {
    const M = SI_MONTHS[monthIndex];
    if (!M) return;
    const wd = (new Date(Date.UTC(M.y, M.m, d.day)).getUTCDay() + 6) % 7;
    const at = (delta: number) => new Date(Date.UTC(M.y, M.m, d.day + delta));
    const monthShift = (n: number) => {
      const last = new Date(Date.UTC(M.y, M.m + n + 1, 0)).getUTCDate();
      return new Date(Date.UTC(M.y, M.m + n, Math.min(d.day, last)));
    };
    const map: Record<string, () => Date> = {
      ArrowLeft: () => at(-1),
      ArrowRight: () => at(1),
      ArrowUp: () => at(-7),
      ArrowDown: () => at(7),
      Home: () => at(-wd),
      End: () => at(6 - wd),
      PageUp: () => monthShift(-1),
      PageDown: () => monthShift(1),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    moveTo(fn());
  };

  return (
    <div>
      <div className={cn("mb-4 flex items-center", compact ? "gap-1.5" : "gap-2")}>
        <h2
          className={cn(
            "min-w-0 flex-1 truncate font-display",
            compact ? "text-[19px]" : "text-[24px]",
          )}
        >
          {cal.title}
        </h2>
        <button
          aria-label="Previous month"
          disabled={!cal.canPrev}
          onClick={() => cal.canPrev && setUi({ monthIndex: monthIndex - 1 })}
          className={roundBtn}
        >
          <ChevronLeft size={18} strokeWidth={1.8} />
        </button>
        <button
          onClick={onToday}
          className="h-11 shrink-0 rounded-full border border-line2 bg-raised px-3.5 text-[13px] font-semibold transition hover:brightness-125"
        >
          Today
        </button>
        <button
          aria-label="Next month"
          disabled={!cal.canNext}
          onClick={() => cal.canNext && setUi({ monthIndex: monthIndex + 1 })}
          className={roundBtn}
        >
          <ChevronRight size={18} strokeWidth={1.8} />
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 gap-1.5" aria-hidden>
        {WEEKDAYS_SHORT.map((w) => (
          <span key={w} className="text-center text-[11px] text-faint">
            {w}
          </span>
        ))}
      </div>

      <div ref={gridRef} role="group" aria-label={cal.title} className="grid grid-cols-7 gap-1.5">
        {cal.cells.map((c, i) => {
          if (c.blank) return <span key={`b${i}`} aria-hidden />;
          const st = cellStyle(c);
          return (
            <button
              key={c.key}
              data-day-key={c.key}
              aria-label={c.aria}
              aria-pressed={c.isSelected}
              tabIndex={c.key === tabKey ? 0 : -1}
              onFocus={() => setFocusKey(c.key)}
              onKeyDown={(e) => onKey(e, c)}
              onClick={() => onPick(c.key)}
              className={cn(
                "relative flex min-w-0 flex-col border text-left transition hover:brightness-125",
                compact
                  ? "h-[52px] rounded-[12px] px-1.5 pt-1.5 pb-2"
                  : "min-h-[76px] rounded-[14px] px-2 pt-2 pb-3",
              )}
              style={{
                color: tv(st.text),
                fontWeight: st.weight,
                background: tv(st.bg),
                borderColor: tv(st.border),
              }}
            >
              <span className="flex items-start justify-between gap-1">
                <span className={compact ? "text-[13px]" : "text-[15px]"}>{c.day}</span>
                {!compact && <MoonIcon path={c.moonPath} size={14} />}
              </span>
              {compact ? (
                <>
                  <span className="mt-auto">
                    <MoonIcon path={c.moonPath} size={12} />
                  </span>
                  {c.event && (
                    <span
                      className="absolute top-1.5 right-1.5 size-[5px] rounded-full"
                      style={{ background: tv(c.eventTone) }}
                    />
                  )}
                </>
              ) : (
                <span className="mt-1 flex h-3 min-w-0 items-center gap-1">
                  {c.event && (
                    <>
                      <span
                        className="size-1.5 shrink-0 rounded-full"
                        style={{ background: tv(c.eventTone) }}
                      />
                      <span className="truncate text-[10px] font-normal text-muted">{c.event}</span>
                    </>
                  )}
                </span>
              )}
              <span
                className={cn(
                  "absolute h-0.5 rounded-full bg-line",
                  compact ? "inset-x-1.5 bottom-1" : "inset-x-2.5 bottom-1.5",
                )}
              >
                <span
                  className="block h-full rounded-full bg-accent"
                  style={{ width: `${c.darkness}%` }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-[12px] text-faint">
        {compact ? "Tap" : "Click"} a night for targets and gear · bar = darkness · dot = sky event
      </p>
    </div>
  );
}
