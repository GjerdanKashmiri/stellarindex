import { Star } from "lucide-react";
import { SKY_CHALLENGE } from "@/lib/stellarindex-logic";
import { cn } from "@/lib/utils";

export function ChallengeCard() {
  return (
    <section
      className="nebula rounded-[18px] border border-line2 p-3.5"
      aria-label={SKY_CHALLENGE.title}
    >
      <div className="mb-3 flex items-center gap-2">
        <Star size={16} strokeWidth={1.8} className="shrink-0 text-accent" />
        <h2 className="min-w-0 flex-1 text-[14px] font-semibold">{SKY_CHALLENGE.title}</h2>
        <span className="text-[12px] text-muted">{SKY_CHALLENGE.region}</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {SKY_CHALLENGE.tiers.map((t) => (
          <div
            key={t.name}
            className={cn(
              "min-w-0 rounded-xl border bg-veil p-3",
              t.caught ? "border-good" : "border-line",
            )}
          >
            <p className="text-[12px] font-semibold text-muted">{t.tier}</p>
            <p className="mt-0.5 text-[14px] font-semibold">{t.name}</p>
            <p className="mt-0.5 font-mono text-[11px] text-muted">{t.best}</p>
            <p
              className={cn(
                "mt-2 text-[12px] font-semibold",
                t.caught ? "text-good" : "text-muted",
              )}
            >
              {t.status}
            </p>
            <p className="text-[11px] text-muted">{t.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
