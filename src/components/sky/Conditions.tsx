import { Bell } from "lucide-react";
import { CLEAR_SKY_ALERT_NOTE, conditionCards } from "@/lib/stellarindex-logic";
import { PlusBadge, Switch } from "@/components/ui/stellar";
import { useStore } from "@/lib/store";
import { MoonIcon } from "./MoonIcon";
import { tv } from "./tone";

type Cards = ReturnType<typeof conditionCards>;
export type CardKind = "clouds" | "moon" | "darkness" | "atmosphere";

export function ConditionCard({ kind, cards }: { kind: CardKind; cards: Cards }) {
  const box = "min-w-0 rounded-[18px] border border-line bg-panel p-3.5";
  if (kind === "clouds") {
    const c = cards.clouds;
    return (
      <section className={box} aria-label="Clouds">
        <p className="text-[12px] text-muted">Clouds</p>
        <p className="mt-1 font-display text-[30px] leading-none tracking-[-0.02em] tabular-nums">
          {String(c.value).replace(/\s+%/, "%")}
        </p>
        <div className="mt-3 h-1 rounded-full bg-line">
          <div
            className="h-full rounded-full"
            style={{ width: `${c.barPct}%`, background: tv(c.tone) }}
          />
        </div>
        <p className="mt-2 text-[13px] font-semibold" style={{ color: tv(c.tone) }}>
          {c.label}
        </p>
      </section>
    );
  }
  if (kind === "moon") {
    const m = cards.moon;
    return (
      <section className={box} aria-label="Moon">
        <p className="text-[12px] text-muted">Moon</p>
        <div className="mt-2">
          <MoonIcon path={m.path} size={32} />
        </div>
        <p className="mt-2 text-[13px] font-semibold">{m.phase}</p>
        <p className="mt-0.5 text-[12px] text-muted">
          {m.illum} lit · next: {m.next}
        </p>
      </section>
    );
  }
  if (kind === "darkness") {
    const d = cards.darkness;
    return (
      <section className={box} aria-label="Sky darkness">
        <p className="text-[12px] text-muted">Sky darkness</p>
        <p className="mt-1 leading-none">
          <span className="font-display text-[30px]">{d.bortle}</span>
          <span className="text-[14px] text-muted"> Bortle</span>
        </p>
        <div className="mt-3 flex gap-1">
          {d.scale.map((t, i) => (
            <span key={i} className="h-1 flex-1 rounded-full" style={{ background: tv(t) }} />
          ))}
        </div>
        <p className="mt-2 text-[12px] text-muted">SQM ≈ {d.sqm}</p>
      </section>
    );
  }
  return (
    <section className={box} aria-label="Atmosphere">
      <p className="text-[12px] text-muted">Atmosphere</p>
      <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {cards.atmosphere.map((a) => (
          <div key={a.k} className="min-w-0">
            <dt className="text-[11px] text-muted">{a.k}</dt>
            <dd className="truncate text-[13px] font-semibold" style={{ color: tv(a.tone) }}>
              {a.v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function AlertCard() {
  const on = useStore((s) => s.prefs.alert);
  const setAlert = useStore((s) => s.setAlert);
  const trial = useStore((s) => s.plus.trial);
  return (
    <section className="glass rounded-[18px] border border-line p-3.5">
      <div className="flex items-center gap-2.5">
        <Bell size={18} strokeWidth={1.8} className="shrink-0 text-accent" />
        <p className="min-w-0 flex-1 text-[14px] font-semibold">Alert me when it’s clear here</p>
        <PlusBadge />
        <Switch checked={on} onChange={setAlert} label="Clear-sky alert" />
      </div>
      {on && (
        <p className="mt-2 text-[12px] text-muted">
          {CLEAR_SKY_ALERT_NOTE}
          {trial && " · Plus trial"}
        </p>
      )}
    </section>
  );
}
