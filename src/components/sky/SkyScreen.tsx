import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye } from "lucide-react";
import { SI_TODAY, conditionCards, key, nightHeader } from "@/lib/stellarindex-logic";
import { monthIndexOf } from "@/lib/sky-search";
import { useStore } from "@/lib/store";
import { useIsMobile } from "@/hooks/use-mobile";
import { BackToTop, BottomSheet, OfflineChip, SideDrawer } from "@/components/ui/stellar";
import { PageHeader } from "@/components/shell/PageHeader";
import { AvatarMenu } from "@/components/shell/AvatarMenu";
import { cn } from "@/lib/utils";
import { Calendar } from "./Calendar";
import { AlertCard, ConditionCard, type CardKind } from "./Conditions";
import { ChallengeCard } from "./Challenge";
import { NightDetail } from "./NightDetail";

export const TODAY_KEY = key(SI_TODAY.y, SI_TODAY.m, SI_TODAY.d);
const OFFLINE_LABEL = "Offline · forecast from 18:40";
const PAGES: CardKind[][] = [
  ["clouds", "moon"],
  ["darkness", "atmosphere"],
];

function MobilePager({ cards }: { cards: ReturnType<typeof conditionCards> }) {
  const [page, setPage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const pages = useRef<(HTMLDivElement | null)[]>([]);
  const [h, setH] = useState<number | undefined>(undefined);
  useEffect(() => {
    const el = pages.current[page];
    if (!el) return;
    const measure = () => setH(el.offsetHeight);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [page]);
  return (
    <div>
      <div
        ref={ref}
        style={h ? { height: h, transition: "height .2s" } : undefined}
        onScroll={(e) =>
          setPage(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))
        }
        className="flex snap-x snap-mandatory items-start overflow-x-auto overflow-y-hidden [scrollbar-width:none]"
        aria-label="Conditions"
      >
        {PAGES.map((p, i) => (
          <div
            key={i}
            ref={(el) => {
              pages.current[i] = el;
            }}
            className="grid w-full shrink-0 snap-start grid-cols-2 gap-2.5"
            aria-label={`Page ${i + 1} of 2`}
          >
            {p.map((k) => (
              <ConditionCard key={k} kind={k} cards={cards} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {PAGES.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === page ? "w-[18px] bg-text" : "w-1.5 bg-line2",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function SkyScreen({ night, setNight }: { night: string; setNight: (k: string) => void }) {
  const offline = useStore((s) => s.network === "offline");
  const nightVision = useStore((s) => s.prefs.nightVision);
  const setNightVision = useStore((s) => s.setNightVision);
  const selectNight = useStore((s) => s.selectNight);
  const setUi = useStore((s) => s.setUi);
  const isMobile = useIsMobile();
  const lastKey = useRef("");

  useEffect(() => {
    selectNight(night);
    if (night) {
      lastKey.current = night;
      const mi = monthIndexOf(night);
      if (mi >= 0) setUi({ monthIndex: mi });
    }
  }, [night, selectNight, setUi]);

  const shown = night || TODAY_KEY;
  const h = nightHeader(shown);
  const cards = conditionCards(shown);

  const close = () => {
    const k = lastKey.current;
    setNight("");
    requestAnimationFrame(() => {
      const btns = Array.from(
        document.querySelectorAll<HTMLButtonElement>(`[data-day-key="${k}"]`),
      );
      (btns.find((b) => b.offsetParent !== null) ?? btns[0])?.focus();
    });
  };
  const today = () => {
    setUi({ monthIndex: 0 });
    if (night) setNight("");
  };
  const cal = (compact: boolean) => (
    <Calendar compact={compact} selected={night} onPick={setNight} onToday={today} />
  );
  const journalBtn = (
    <Link
      to="/journal"
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-accent font-semibold text-accent-ink transition hover:brightness-110"
    >
      Open tonight’s journal <ArrowRight size={18} strokeWidth={1.8} />
    </Link>
  );

  return (
    <>
      <div className="hidden md:block" data-testid="sky-desktop">
        <PageHeader
          title="Sky"
          subline={`${h.label} ${h.title}${h.note}`}
          right={
            <div className="flex items-center gap-3">
              {offline && <OfflineChip label={OFFLINE_LABEL} />}
              <span className="text-[12px] text-muted">sample data</span>
            </div>
          }
        />
        <div className="flex flex-wrap items-start gap-5">
          <section
            className="glass min-w-0 rounded-[22px] border border-line p-5"
            style={{ flex: "999 1 560px" }}
          >
            {cal(false)}
          </section>
          <div className="flex min-w-0 flex-col gap-3.5" style={{ flex: "1 1 340px" }}>
            <div className="grid grid-cols-2 gap-2.5">
              {(["clouds", "moon", "darkness", "atmosphere"] as const).map((k) => (
                <ConditionCard key={k} kind={k} cards={cards} />
              ))}
            </div>
            <AlertCard />
            <ChallengeCard />
            {journalBtn}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:hidden" data-testid="sky-mobile">
        <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h1 className="font-display text-[28px] leading-tight font-medium">Sky</h1>
          <div className="flex items-center gap-2">
            <button
              aria-label="Night vision"
              aria-pressed={nightVision}
              onClick={() => setNightVision(!nightVision)}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border border-line2",
                nightVision ? "bg-accent-soft text-accent" : "bg-raised text-text",
              )}
            >
              <Eye size={18} strokeWidth={1.8} />
            </button>
            <AvatarMenu placement="header" />
          </div>
        </header>
        <div>
          <div className="mb-2.5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
            <h2 className="truncate text-[13px] font-semibold">
              {h.label} · {h.title}
            </h2>
            {offline ? (
              <OfflineChip label={OFFLINE_LABEL} />
            ) : (
              <span className="text-[11px] text-faint">swipe for more</span>
            )}
          </div>
          <MobilePager cards={cards} />
        </div>
        <AlertCard />
        <ChallengeCard />
        <section className="glass rounded-[22px] border border-line p-3.5">{cal(true)}</section>
        <BackToTop />
      </div>

      {isMobile ? (
        <BottomSheet open={!!night} onClose={close} label="Selected night">
          {night && <NightDetail nightKey={night} onClose={close} mobile />}
        </BottomSheet>
      ) : (
        <SideDrawer open={!!night} onClose={close} label="Selected night">
          {night && <NightDetail nightKey={night} onClose={close} />}
        </SideDrawer>
      )}
    </>
  );
}
