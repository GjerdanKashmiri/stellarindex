import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomSheet } from "@/components/ui/stellar";

const linkCls =
  "flex min-h-10 items-center justify-between gap-2 rounded-xl border border-line px-3 text-left text-[13px] transition hover:bg-raised";

function Body({ done }: { done: () => void }) {
  const goOffline = useStore((s) => s.goOffline);
  const go = useNavigate();
  const arrow = <ArrowRight size={15} strokeWidth={1.8} className="shrink-0 text-accent" />;
  return (
    <>
      <h2 className="font-display text-[19px] leading-tight font-medium">
        StellarIndex · clickable prototype
      </h2>
      <p className="mt-1.5 text-[13px] leading-[1.5] text-muted">
        Everything runs on sample data in your browser — no account, nothing uploaded. Try these:
      </p>
      <div className="mt-3 flex flex-col gap-1.5">
        <Link to="/" search={{ night: "2026-12-13" }} onClick={done} className={linkCls}>
          Open the Geminids night {arrow}
        </Link>
        <Link to="/import" search={{ file: 1 }} onClick={done} className={linkCls}>
          Import a phone shot through an eyepiece {arrow}
        </Link>
        <button
          onClick={() => {
            done();
            goOffline();
            go({ to: "/journal" });
          }}
          className={linkCls}
        >
          Go offline like at a dark site {arrow}
        </button>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={done}
          className="h-10 shrink-0 rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-ink"
        >
          Got it
        </button>
        <span className="text-[12px] text-muted">Shift + D opens demo controls</span>
      </div>
    </>
  );
}

function Card({ done }: { done: () => void }) {
  return (
    <aside
      aria-label="Welcome"
      className="si-fade fixed right-6 bottom-6 z-[55] w-[360px] rounded-[20px] border border-line2 bg-solid p-5 shadow-2xl"
    >
      <Body done={done} />
    </aside>
  );
}

/** First-visit card for judges; the seen flag lives in prefs, so Reset brings it back. */
export function Welcome() {
  const hydrated = useStore((s) => s.hydrated);
  const seen = useStore((s) => s.prefs.welcome);
  const setSeen = useStore((s) => s.setWelcomeSeen);
  const isMobile = useIsMobile();
  if (!hydrated || seen) return null;
  if (isMobile)
    return (
      <BottomSheet open onClose={setSeen} label="Welcome">
        <Body done={setSeen} />
      </BottomSheet>
    );
  return <Card done={setSeen} />;
}
