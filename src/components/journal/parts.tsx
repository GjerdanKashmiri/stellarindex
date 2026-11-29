import { usePending } from "@/hooks/ui-hooks";
import { Check, CloudOff, Globe, Lock, RefreshCw, Star } from "lucide-react";
import { NET_CHIP, challengeChip } from "@/lib/stellarindex-logic";
import { useStore, type Visibility } from "@/lib/store";
import { tv } from "@/components/sky/tone";
import { cn } from "@/lib/utils";

export function NetChip() {
  const net = useStore((s) => s.network);
  const reconnect = useStore((s) => s.reconnect);
  if (net === "online") return null;
  const c = NET_CHIP[net];
  const Icon = net === "offline" ? CloudOff : net === "syncing" ? RefreshCw : Check;
  const cls =
    "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold";
  const style = { color: tv(c.tone), borderColor: tv(c.tone) };
  const inner = (
    <>
      <Icon size={14} strokeWidth={1.8} className={net === "syncing" ? "animate-spin" : ""} />
      {c.label}
    </>
  );
  return net === "offline" ? (
    <button aria-label={c.aria} onClick={reconnect} className={cls} style={style}>
      {inner}
    </button>
  ) : (
    <span role="status" aria-label={c.aria} className={cls} style={style}>
      {inner}
    </span>
  );
}

export function ChallengeChip() {
  const pending = usePending();
  return (
    <span className="nebula inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border border-line2 px-3 text-[12px] font-semibold">
      <Star size={13} strokeWidth={1.8} className="text-accent" />
      {challengeChip(pending)}
    </span>
  );
}

export function VisibilityToggle({ full }: { full?: boolean }) {
  const v = useStore((s) => s.session.visibility);
  const setV = useStore((s) => s.setVisibility);
  const showToast = useStore((s) => s.showToast);
  const opts: { id: Visibility; label: string; Icon: typeof Lock }[] = [
    { id: "private", label: "Private", Icon: Lock },
    { id: "public", label: "Public", Icon: Globe },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Visibility"
      className={cn("inline-flex shrink-0 rounded-full bg-raised p-1", full && "flex-1")}
    >
      {opts.map(({ id, label, Icon }) => (
        <button
          key={id}
          role="radio"
          aria-checked={v === id}
          onClick={() => {
            if (v === id) return;
            setV(id);
            if (id === "public") showToast("Session is public — it can appear in Community", 2600);
          }}
          className={cn(
            "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] transition",
            v === id ? "bg-accent-soft text-text" : "text-muted hover:text-text",
          )}
        >
          <Icon size={14} strokeWidth={1.8} />
          {label}
        </button>
      ))}
    </div>
  );
}
