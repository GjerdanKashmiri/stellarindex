import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { RotateCcw, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { useIsMobile } from "@/hooks/use-mobile";
import { useFocusTrap } from "@/hooks/ui-hooks";
import { BottomSheet, Switch } from "@/components/ui/stellar";
import { cn } from "@/lib/utils";
import { PalettePicker } from "./PalettePicker";

const linkCls =
  "flex min-h-10 items-center rounded-xl px-2.5 text-[13px] transition hover:bg-raised";

function Body({ close }: { close: () => void }) {
  const net = useStore((s) => s.network);
  const setNetwork = useStore((s) => s.setNetwork);
  const goOffline = useStore((s) => s.goOffline);
  const reconnect = useStore((s) => s.reconnect);
  const trial = useStore((s) => s.plus.trial);
  const setTrial = useStore((s) => s.setTrial);
  const resetDemo = useStore((s) => s.resetDemo);
  const offline = net === "offline";
  const h = "mt-4 mb-1.5 text-[12px] font-semibold text-muted";
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold">Demo controls</h2>
          <p className="text-[12px] text-muted">Demo — simulations only</p>
        </div>
        <button
          aria-label="Close demo controls"
          onClick={close}
          className="flex size-9 items-center justify-center rounded-full border border-line2"
        >
          <X size={16} strokeWidth={1.8} />
        </button>
      </div>

      <p className={h}>Network</p>
      <div className="flex items-center gap-2">
        <div role="radiogroup" aria-label="Network" className="flex rounded-full bg-raised p-1">
          {(["online", "offline"] as const).map((n) => (
            <button
              key={n}
              role="radio"
              aria-checked={n === "offline" ? offline : !offline}
              onClick={() => (n === "offline" ? goOffline() : setNetwork("online"))}
              className={cn(
                "h-8 rounded-full px-3 text-[13px] capitalize",
                (n === "offline") === offline ? "bg-accent-soft text-text" : "text-muted",
              )}
            >
              {n}
            </button>
          ))}
        </div>
        <button
          disabled={!offline}
          onClick={reconnect}
          className="h-9 rounded-full border border-line2 px-3 text-[13px] disabled:opacity-45"
        >
          Simulate reconnect
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[13px]">Plus trial</span>
        <Switch checked={trial} onChange={setTrial} label="Plus trial" />
      </div>

      <p className={h}>Jump to a demo state</p>
      <nav aria-label="Demo states" className="flex flex-col">
        <Link to="/" search={{ night: "2026-12-13" }} onClick={close} className={linkCls}>
          Geminids night
        </Link>
        <Link
          to="/community"
          search={{ tab: "events", loc: "AUS" }}
          onClick={close}
          className={linkCls}
        >
          Community · Austin events
        </Link>
        <Link to="/journal" search={{ sessions: true }} onClick={close} className={linkCls}>
          Journal · sessions
        </Link>
        <Link to="/import" search={{ file: 2 }} onClick={close} className={linkCls}>
          Import · failed file
        </Link>
        <Link to="/import" search={{ file: 1, tab: "rig" }} onClick={close} className={linkCls}>
          Import · phone on eyepiece
        </Link>
        <Link to="/export" search={{ format: "reddit" }} onClick={close} className={linkCls}>
          Export · Reddit
        </Link>
      </nav>

      <p className={h}>Palette</p>
      <PalettePicker />

      <button
        onClick={() => {
          resetDemo();
          close();
        }}
        className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-line2 text-[13px]"
      >
        <RotateCcw size={15} strokeWidth={1.8} /> Reset demo data
      </button>
    </>
  );
}

function Popover({ close }: { close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref);
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [close]);
  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Demo controls"
      className="si-fade fixed bottom-6 left-[100px] z-[70] max-h-[calc(100vh-48px)] w-[360px] overflow-y-auto rounded-2xl border border-line2 bg-solid p-4 shadow-2xl"
    >
      <Body close={close} />
    </div>
  );
}

/** Hidden presentation controls: Shift + D, or five taps on the phone avatar. */
export function DemoPanel() {
  const open = useStore((s) => s.demoOpen);
  const setOpen = useStore((s) => s.setDemoOpen);
  const isMobile = useIsMobile();
  const closeRef = useRef(() => setOpen(false));

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (!e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || e.key.toLowerCase() !== "d") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      setOpen(!useStore.getState().demoOpen);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [setOpen]);

  if (isMobile)
    return (
      <BottomSheet open={open} onClose={closeRef.current} label="Demo controls">
        <Body close={closeRef.current} />
      </BottomSheet>
    );
  return open ? <Popover close={closeRef.current} /> : null;
}
