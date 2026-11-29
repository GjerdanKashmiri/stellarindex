import { X } from "lucide-react";
import { QUOTE_COPY, SI_OFFERS, moon, moonPath, nightDetail } from "@/lib/stellarindex-logic";
import { PrimaryButton, SecondaryButton } from "@/components/ui/stellar";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { MoonIcon } from "./MoonIcon";
import { tv } from "./tone";

const MONTHS =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
/** "Sun 13 → Mon 14 December 2026" → "… 14 Dec 2026" for the phone sheet. */
export const shortMonth = (t: string) => t.replace(MONTHS, (m) => m.slice(0, 3));

const H = ({ children }: { children: string }) => (
  <h3 className="mt-6 mb-3 text-[13px] font-semibold text-muted">{children}</h3>
);

export function NightDetail({
  nightKey,
  onClose,
  mobile,
}: {
  nightKey: string;
  onClose: () => void;
  mobile?: boolean;
}) {
  const targetIndex = useStore((s) => s.ui.targetIndex);
  const setTarget = useStore((s) => s.setTarget);
  const quote = useStore((s) => s.quote);
  const act = useStore((s) => s.quoteAct);
  const n = nightDetail(nightKey, targetIndex);
  const [y = 2026, m = 1, d = 1] = nightKey.split("-").map(Number);
  const chip = "inline-flex h-7 items-center gap-1.5 rounded-full bg-chip px-3 text-[12px]";

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] text-muted">{n.label}</p>
          <h2 className={cn("font-display leading-tight", mobile ? "text-[22px]" : "text-[24px]")}>
            {mobile ? shortMonth(n.title) : n.title}
          </h2>
        </div>
        <button
          aria-label="Close and return to calendar"
          onClick={onClose}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line2 bg-raised text-text"
        >
          <X size={18} strokeWidth={1.8} />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className={chip}>
          <span className="size-2 rounded-full" style={{ background: tv(n.chips.cloud.tone) }} />
          {n.chips.cloud.value} cloud
        </span>
        <span className={chip}>
          <MoonIcon path={moonPath(moon(y, m - 1, d))} size={12} />
          {n.chips.moon}
        </span>
        <span className={chip}>{n.chips.bortle}</span>
      </div>

      <H>Sky events</H>
      <ul className="flex flex-col gap-3">
        {n.events.map((e) => (
          <li key={e.title} className="flex gap-3">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full"
              style={{ background: tv(e.tone) }}
            />
            <div className="min-w-0">
              <p className="text-[14px] font-semibold">{e.title}</p>
              <p className="text-[13px] leading-[1.45] text-muted">{e.detail}</p>
            </div>
          </li>
        ))}
      </ul>

      <H>Best targets</H>
      <div className="grid grid-cols-2 gap-2.5">
        {n.targets.map((t, i) => (
          <button
            key={t.id}
            aria-pressed={t.selected}
            onClick={() => setTarget(i)}
            className={cn(
              "min-w-0 rounded-2xl border p-3 text-left transition hover:brightness-125",
              t.selected ? "border-accent bg-accent-soft" : "border-line",
            )}
          >
            <p className="text-[14px] font-semibold">{t.name}</p>
            <p className="mt-0.5 font-mono text-[12px] text-accent">{t.best}</p>
            <p className="mt-0.5 text-[12px] text-muted">{t.meta}</p>
          </button>
        ))}
      </div>

      <H>{`Your gear for ${n.selected.short}`}</H>
      <div className={cn("grid gap-2.5", mobile ? "grid-cols-1" : "grid-cols-2")}>
        {n.recs.map((r) => (
          <div key={r.mode} className="rounded-2xl bg-raised p-3">
            <p className="mb-2 text-[12px] font-semibold text-accent">{r.mode}</p>
            <div className="flex flex-wrap gap-1.5">
              {r.parts.map((p) => (
                <span key={p} className="rounded-lg bg-chip px-2 py-1 text-[12px]">
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <section
        className="mt-6 rounded-2xl border border-dashed border-line2 p-4"
        aria-label={QUOTE_COPY.heading}
      >
        <p className="text-[11px] tracking-wide text-accent2 uppercase">{QUOTE_COPY.heading}</p>
        <p className="mt-1 text-[15px] font-semibold">{n.missing.item}</p>
        <p className="mt-1 text-[13px] text-muted">{n.missing.why}</p>
        <div className="mt-4" aria-live="polite">
          {quote.state === "idle" && (
            <>
              <PrimaryButton className="w-full" onClick={() => act("start")}>
                {QUOTE_COPY.idleButton}
              </PrimaryButton>
              <p className="mt-2 text-[12px] text-muted">{QUOTE_COPY.idleNote}</p>
            </>
          )}
          {quote.state === "consent" && (
            <>
              <p className="text-[13px]">{QUOTE_COPY.consent}</p>
              <div className="mt-3 flex gap-2">
                <PrimaryButton onClick={() => act("send")}>{QUOTE_COPY.consentSend}</PrimaryButton>
                <SecondaryButton onClick={() => act("cancel")}>
                  {QUOTE_COPY.consentCancel}
                </SecondaryButton>
              </div>
            </>
          )}
          {quote.state === "sent" && (
            <>
              <p className="text-[13px]">{QUOTE_COPY.sent}</p>
              <button
                onClick={() => act("showOffers")}
                className="mt-2 min-h-11 text-[13px] font-semibold text-accent"
              >
                {QUOTE_COPY.showOffers}
              </button>
            </>
          )}
          {quote.state === "offers" && (
            <>
              <ul className="flex flex-col divide-y divide-line">
                {SI_OFFERS.map((o) => (
                  <li
                    key={o.shop}
                    className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold">{o.shop}</p>
                      <p className="text-[12px] text-muted">{o.when}</p>
                    </div>
                    <span className="text-[14px] font-semibold">{o.price}</span>
                    <button
                      onClick={() => act({ accept: o.shop })}
                      aria-label={`${QUOTE_COPY.accept} ${o.shop}`}
                      className="h-9 rounded-full bg-accent px-3 text-[12px] font-semibold text-accent-ink"
                    >
                      {QUOTE_COPY.accept}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[12px] text-muted">{QUOTE_COPY.offersTag}</p>
            </>
          )}
          {quote.state === "done" && (
            <p className="text-[13px] text-good">{QUOTE_COPY.done(quote.winner)}</p>
          )}
        </div>
      </section>
    </div>
  );
}
