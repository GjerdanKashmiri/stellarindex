import { PLUS_PRICE } from "@/lib/pricing";
import { Link, useRouter } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { PLANS } from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { PrimaryButton } from "@/components/ui/stellar";

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-[14px]">
          <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-good" />
          <span className="min-w-0">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function PlansScreen() {
  const trial = useStore((s) => s.plus.trial);
  const setTrial = useStore((s) => s.setTrial);
  const router = useRouter();
  const close = () => {
    if (window.history.length > 1) router.history.back();
    else void router.navigate({ to: "/" });
  };
  const { free, plus, clubs, shops, never } = PLANS;
  return (
    <div className="mx-auto max-w-[1180px] px-4 py-6 md:px-8 md:py-[26px]">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-[14px] text-muted hover:text-text"
        >
          ← StellarIndex
        </Link>
        <button
          onClick={close}
          aria-label="Close"
          className="flex size-11 items-center justify-center rounded-full border border-line2 bg-raised text-text"
        >
          <X size={18} strokeWidth={1.8} />
        </button>
      </div>
      <header className="mb-6">
        <h1 className="font-display text-[28px] leading-tight font-medium md:text-[32px]">
          {PLANS.title}
        </h1>
        <p className="mt-1 text-[14px] text-muted">{PLANS.subline}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="glass rounded-[22px] border border-line p-5">
          <h2 className="font-display text-[22px]">
            {free.name} <span className="text-[14px] text-muted">{free.price}</span>
          </h2>
          <Checks items={free.items} />
        </section>
        <section className="nebula rounded-[22px] border-[1.5px] border-accent p-5">
          <h2 className="font-display text-[22px]">
            {plus.name} <span className="text-[14px] text-muted">{PLUS_PRICE}</span>
          </h2>
          <p className="mt-2 text-[14px] text-muted">{plus.lead}</p>
          <Checks items={plus.items} />
          <div className="mt-5">
            {trial ? (
              <p className="text-[14px] text-good">{plus.trialOn}</p>
            ) : (
              <PrimaryButton pill onClick={() => setTrial(true)}>
                {plus.trial}
              </PrimaryButton>
            )}
            <p className="mt-3 text-[12px] text-muted">{plus.note}</p>
          </div>
        </section>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[clubs, shops].map((c) => (
          <section key={c.name} className="glass rounded-[22px] border border-line p-5">
            <h2 className="text-[15px] font-semibold">{c.name}</h2>
            <p className="mt-1.5 text-[13px] text-muted">{c.body}</p>
          </section>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <p className="mr-1 text-[14px] font-semibold">{never.title}</p>
        {never.items.map((i) => (
          <span
            key={i}
            className="inline-flex h-8 items-center rounded-full border border-line2 px-3 text-[13px]"
          >
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}
