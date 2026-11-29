import { useEffect, useRef, useState } from "react";
import { Check, Clock, CloudOff, Loader2, RotateCcw, Star, Upload, X } from "lucide-react";
import {
  IMPORT_STEP_MS,
  importView,
  type ImportState,
  type ImportTab,
} from "@/lib/stellarindex-logic";
import { useStore, type Imports } from "@/lib/store";
import { useIsMobile } from "@/hooks/use-mobile";
import { PlusBadge } from "@/components/ui/stellar";
import { SolvedFrame } from "@/components/frame/SolvedFrame";
import { useWidth } from "@/hooks/ui-hooks";
import { DEEP_MS, toImportState } from "@/lib/import-state";
import { tv } from "@/components/sky/tone";
import { cn } from "@/lib/utils";

type View = ReturnType<typeof importView>;
const TABS: { id: ImportTab; label: string }[] = [
  { id: "result", label: "Result" },
  { id: "rig", label: "Rig" },
  { id: "details", label: "Details" },
];
const sel = "mt-1 h-11 w-full rounded-xl border border-line2 bg-raised px-3 text-[14px] text-text";

function StepIcon({ state }: { state: View["steps"][number]["state"] }) {
  if (state === "done") return <Check size={16} strokeWidth={2} className="text-good" />;
  if (state === "running")
    return <Loader2 size={16} strokeWidth={2} className="animate-spin text-accent" />;
  if (state === "failed") return <X size={16} strokeWidth={2} className="text-bad" />;
  if (state === "pending") return <Clock size={16} strokeWidth={2} className="text-warn" />;
  return <span className="m-[5px] block size-1.5 rounded-full bg-line2" />;
}

function ResultTab({
  v,
  set,
  file,
  onDeep,
}: {
  v: View;
  set: (p: Partial<Imports>) => void;
  file: number;
  onDeep: () => void;
}) {
  const r = v.result;
  const failedFile = file === 2;
  return (
    <div className="flex flex-col gap-3">
      <ol aria-label="Steps" className="flex flex-col gap-1">
        {v.steps.map((s) => (
          <li
            key={s.title}
            data-state={s.state}
            className={cn(
              "grid grid-cols-[20px_minmax(0,1fr)] gap-2.5 rounded-xl px-2.5 py-2",
              s.state === "running" && "bg-accent-soft",
            )}
          >
            <span className="pt-0.5">
              <StepIcon state={s.state} />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block text-[13px] font-semibold",
                  s.state === "waiting" && "text-muted",
                  s.state === "failed" && "text-bad",
                )}
              >
                {s.title}
              </span>
              <span className="block font-mono text-[12px] break-words text-muted">{s.detail}</span>
            </span>
          </li>
        ))}
      </ol>
      {r.challenge && (
        <section className="nebula flex gap-3 rounded-[16px] border border-line2 bg-solid p-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-chip text-accent">
            <Star size={18} strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] tracking-wide text-muted uppercase">{r.challenge.tier}</p>
            <p className="text-[15px] font-semibold">{r.challenge.title}</p>
            <p className="text-[12px] text-muted">{r.challenge.note}</p>
          </div>
        </section>
      )}
      {r.solved && (
        <section aria-label="Identified" className="rounded-[16px] border border-accent p-4">
          <p className="text-[11px] font-semibold tracking-wide text-accent uppercase">
            {r.idLabel}
          </p>
          <p className="mt-1 font-display text-[24px] leading-tight">{r.object.name}</p>
          <p className="text-[13px] text-muted">{r.object.sub}</p>
          <label className="mt-3 block text-[12px] text-muted">
            Change object
            <select
              className={sel}
              value={r.object.id}
              onChange={(e) =>
                failedFile
                  ? set({ pick: e.target.value, deep: undefined })
                  : set({ obj: e.target.value })
              }
            >
              {r.catalog.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <dl className="mt-3 grid grid-cols-3 gap-2.5">
            {r.object.facts.map((f) => (
              <div key={f.k} className="min-w-0">
                <dt className="text-[11px] text-muted">{f.k}</dt>
                <dd className="truncate font-mono text-[13px]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] text-muted">Matched by</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {r.matched.map((m) => (
              <span key={m} className="rounded-full bg-chip px-2.5 py-1 text-[12px]">
                {m}
              </span>
            ))}
          </div>
        </section>
      )}
      {r.failed && (
        <section aria-label="Couldn’t solve" className="rounded-[16px] border border-warn p-4">
          <p className="text-[11px] font-semibold tracking-wide text-warn uppercase">
            {r.failCopy.label}
          </p>
          <p className="mt-1 text-[15px] font-semibold">{r.failCopy.title}</p>
          <p className="mt-1 text-[13px] text-muted">{r.failCopy.body}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {r.candidates.map((c) => (
              <button
                key={c.id}
                onClick={() => set({ pick: c.id })}
                className="min-w-0 rounded-xl border border-line2 p-2.5 text-left hover:bg-raised"
              >
                <span className="block truncate text-[13px] font-semibold">{c.name}</span>
                <span className="block text-[12px] text-muted">{c.meta}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={onDeep}
              className="h-10 rounded-full bg-accent px-4 text-[13px] font-semibold text-accent-ink"
            >
              {r.failCopy.deepButton}
            </button>
            <PlusBadge />
          </div>
          <p className="mt-2 text-[12px] text-muted">{r.failCopy.deepNote}</p>
        </section>
      )}
      {r.pending && (
        <section className="rounded-[16px] border border-dashed border-warn p-4">
          <p className="text-[11px] font-semibold tracking-wide text-warn uppercase">
            {r.pendingCard.label}
          </p>
          <p className="mt-1 text-[15px] font-semibold">{r.pendingCard.title}</p>
          <ul className="mt-2 list-disc pl-5 text-[13px] text-muted">
            {r.pendingCard.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      )}
      {r.working && <p className="text-[13px] text-muted">{r.workingText}</p>}
    </div>
  );
}

function RigTab({ v, set }: { v: View; set: (p: Partial<Imports>) => void }) {
  const r = v.rig;
  return (
    <section className="rounded-[16px] border border-line bg-panel p-4">
      <label className="block text-[12px] text-muted">
        Rig · from tonight’s session
        <select
          className={sel}
          value={r.selected}
          onChange={(e) => set({ rig: e.target.value, ep: undefined })}
        >
          {r.options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-2 text-[12px] text-muted">{r.why}</p>
      {r.afocal && (
        <>
          <label className="mt-4 block text-[12px] text-muted">
            Eyepiece · phone on eyepiece (afocal)
            <select
              className={sel}
              value={r.eyepiece}
              onChange={(e) => set({ ep: e.target.value })}
            >
              {r.eyepieces.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <dl className="mt-3 grid grid-cols-3 gap-2.5">
            {r.calc.map((c) => (
              <div key={c.k} className="min-w-0">
                <dt className="text-[11px] text-muted">{c.k}</dt>
                <dd className="font-mono text-[12px]">{c.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 font-mono text-[11px] text-muted">{r.formula}</p>
        </>
      )}
      {r.check && (
        <p
          data-testid="rig-check"
          className="mt-3 text-[13px] font-semibold"
          style={{ color: r.checkTone === "faint" ? "var(--muted)" : tv(r.checkTone) }}
        >
          {r.check}
        </p>
      )}
    </section>
  );
}

function DetailsTab({ v }: { v: View }) {
  const col = (title: string, rows: { k: string; v: string }[]) => (
    <div className="min-w-0">
      <p className="text-[11px] tracking-wide text-muted uppercase">{title}</p>
      <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[13px]">
        {rows.map((r) => (
          <div key={r.k} className="contents">
            <dt className="text-muted">{r.k}</dt>
            <dd className="font-mono text-[12px]">{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {col("From EXIF", v.exif)}
      {col("Filled in", v.filled)}
    </div>
  );
}

export function ImportScreen({
  tab,
  setTab,
  setFileParam,
  onClose,
  onAdd,
}: {
  tab: ImportTab;
  setTab: (t: ImportTab) => void;
  setFileParam: (f: number) => void;
  onClose: () => void;
  onAdd: () => void;
}) {
  const imports = useStore((s) => s.imports);
  const setImports = useStore((s) => s.setImports);
  const offline = useStore((s) => s.network === "offline");
  const reconnect = useStore((s) => s.reconnect);
  const trial = useStore((s) => s.plus.trial);
  const setTrial = useStore((s) => s.setTrial);
  const showToast = useStore((s) => s.showToast);
  const isMobile = useIsMobile();
  const [overlay, setOverlay] = useState({ ring: true, markers: true, labels: true });
  const [deepRun, setDeepRun] = useState(false);
  const [plusAsk, setPlusAsk] = useState(false);
  const deepBtn = useRef<HTMLElement | null>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const boxW = useWidth(frameBox, 340);
  const v = importView(toImportState(imports, offline));
  const set = (p: Partial<Imports>) => setImports(p);

  // Replay: add a step every IMPORT_STEP_MS until done.
  // Coming back online (from any screen's reconnect) replays the steps to solved.
  const wasOffline = useRef(offline);
  useEffect(() => {
    if (wasOffline.current && !offline) setImports({ stage: 0 });
    wasOffline.current = offline;
  }, [offline, setImports]);
  useEffect(() => {
    if (imports.stage === undefined || imports.stage >= v.stepCount) return;
    const t = setTimeout(() => setImports({ stage: (imports.stage ?? 0) + 1 }), IMPORT_STEP_MS);
    return () => clearTimeout(t);
  }, [imports.stage, v.stepCount, setImports]);

  // Esc: dialog first, then the screen.
  const escRef = useRef(() => {});
  escRef.current = () => {
    if (plusAsk) {
      setPlusAsk(false);
      requestAnimationFrame(() => deepBtn.current?.focus());
    } else onClose();
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && escRef.current();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  const runDeep = () => {
    setDeepRun(true);
    setTimeout(() => {
      setDeepRun(false);
      setImports({ pick: "M45", deep: true });
    }, DEEP_MS);
  };
  const onDeep = () => {
    deepBtn.current = document.activeElement as HTMLElement;
    if (trial) runDeep();
    else setPlusAsk(true);
  };
  const pickFile = (i: number) => {
    if (i === imports.file) return;
    setImports({ file: i }, true);
    setFileParam(i);
  };
  const demoFile = () =>
    showToast("Demo: only the sample files are solved — your file stays on this device", 2600);

  const frameSize = isMobile ? Math.max(200, boxW) : 460;
  const frame = { ...v.frame, ...(deepRun ? { mode: "scanning" as const } : {}) };

  const onQueueKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const btns = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>("button[data-file]:not(:disabled)"),
    );
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    btns[(i + d + btns.length) % btns.length]?.focus();
  };

  const header = (
    <header className="flex shrink-0 items-start justify-between gap-3 border-b border-line px-[22px] py-[18px]">
      <div className="min-w-0">
        <h1 className="font-display text-[22px] leading-tight font-medium md:text-[26px]">
          {v.header.title}
        </h1>
        <p className="mt-0.5 text-[13px] text-muted">{v.header.subline}</p>
      </div>
      <button
        aria-label="Close"
        onClick={onClose}
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line2 bg-raised"
      >
        <X size={18} strokeWidth={1.8} />
      </button>
    </header>
  );
  const banner = v.offline && (
    <div className="flex flex-wrap items-center gap-3 border-b border-warn/40 bg-warn/10 px-[22px] py-3">
      <CloudOff size={18} strokeWidth={1.8} className="shrink-0 text-warn" />
      <div className="min-w-0 flex-1 basis-[220px]">
        <p className="text-[14px] font-semibold">{v.offlineBanner.title}</p>
        <p className="text-[13px] text-muted">{v.offlineBanner.body}</p>
      </div>
      <button
        onClick={() => {
          reconnect();
        }}
        className="h-9 shrink-0 rounded-full border border-line2 px-4 text-[13px] hover:bg-raised max-md:w-full"
      >
        {v.offlineBanner.button}
      </button>
    </div>
  );
  const queue = (
    <div
      role="group"
      aria-label="Queue"
      onKeyDown={onQueueKey}
      className={cn(
        isMobile
          ? "flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 [scrollbar-width:none]"
          : "flex flex-col gap-2",
      )}
    >
      {v.files.map((f, i) => (
        <button
          key={f.name}
          data-file
          aria-pressed={f.selected}
          disabled={f.disabled}
          onClick={() => pickFile(i)}
          className={cn(
            "rounded-[14px] border p-2.5 text-left transition disabled:opacity-60",
            isMobile ? "w-[72%] max-w-[240px] shrink-0 snap-start" : "w-full",
            f.selected ? "border-accent bg-accent-soft" : "border-line bg-panel hover:bg-raised",
          )}
        >
          <span className="block font-mono text-[12px] break-all">{f.name}</span>
          {!isMobile && <span className="mt-0.5 block text-[11px] text-muted">{f.rigLine}</span>}
          <span className="mt-1 flex items-center justify-between gap-2 text-[11px]">
            {!isMobile && <span className="text-muted">{f.size.split(" · ")[0]}</span>}
            <span
              className="font-semibold"
              style={{ color: f.tone === "faint" ? "var(--faint)" : tv(f.tone) }}
            >
              {f.status}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
  const drop = (
    <label
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        demoFile();
      }}
      className="mt-2 flex cursor-pointer flex-col items-center gap-1 rounded-[14px] border border-dashed border-line2 p-4 text-center text-muted hover:text-text"
    >
      <Upload size={18} strokeWidth={1.8} />
      <span className="text-[13px]">{v.dropZone.title}</span>
      <span className="text-[11px]">{v.dropZone.types}</span>
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          if (e.target.files?.length) demoFile();
          e.target.value = "";
        }}
      />
    </label>
  );
  const pills = (
    <div className="flex flex-wrap gap-1.5">
      {(
        [
          ["ring", "Object circle"],
          ["markers", "Star markers"],
          ["labels", "Names"],
        ] as const
      ).map(([k, label]) => (
        <button
          key={k}
          aria-pressed={overlay[k]}
          onClick={() => setOverlay({ ...overlay, [k]: !overlay[k] })}
          className={cn(
            "inline-flex h-8 items-center rounded-full border px-3 text-[12px]",
            overlay[k] ? "border-accent bg-accent-soft" : "border-line text-muted",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
  const frameEl = (
    <SolvedFrame
      size={frameSize}
      {...frame}
      showRing={overlay.ring}
      showMarkers={overlay.markers}
      showLabels={overlay.labels}
    />
  );
  const replay = () => setImports({ stage: 0 });
  const tabs = (
    <div role="tablist" aria-label="Import" className="flex rounded-full bg-raised p-1">
      {TABS.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={tab === t.id}
          onClick={() => setTab(t.id)}
          className={cn(
            "h-9 flex-1 rounded-full px-4 text-[13px] font-semibold transition",
            tab === t.id ? "bg-accent-soft text-text" : "text-muted hover:text-text",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
  const tabBody =
    tab === "result" ? (
      <ResultTab v={v} set={set} file={imports.file} onDeep={onDeep} />
    ) : tab === "rig" ? (
      <RigTab v={v} set={set} />
    ) : (
      <DetailsTab v={v} />
    );
  const footer = (
    <footer
      className={cn(
        "flex shrink-0 items-center gap-3 border-t border-line px-[22px] py-3.5",
        isMobile &&
          "sticky bottom-0 z-30 flex-col bg-solid pb-[calc(14px+env(safe-area-inset-bottom))]",
      )}
    >
      <p className="min-w-0 flex-1 text-[12px] text-muted">{v.footer.note}</p>
      <div className={cn("flex gap-2", isMobile && "w-full")}>
        <button
          onClick={onClose}
          className={cn(
            "h-11 rounded-full border border-line2 px-5 text-[14px]",
            isMobile && "flex-1",
          )}
        >
          {v.footer.cancel}
        </button>
        <button
          onClick={onAdd}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-ink",
            isMobile && "flex-1",
          )}
        >
          <Check size={16} strokeWidth={2} /> {v.footer.add}
        </button>
      </div>
    </footer>
  );
  const dialog = plusAsk && (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <div
        role="alertdialog"
        aria-label="Deep solve is part of Plus"
        className="si-fade w-full max-w-[400px] rounded-[18px] border border-line2 bg-solid p-5 shadow-2xl"
      >
        <p className="text-[16px] font-semibold">Deep solve is part of Plus</p>
        <p className="mt-2 text-[13px] text-muted">
          Matches even a handful of stars against a far larger catalog, in the cloud. Try Plus free
          for 14 days to use it now.
        </p>
        <div className="mt-4 flex gap-2">
          <button
            autoFocus
            onClick={() => {
              setTrial(true);
              setPlusAsk(false);
              runDeep();
            }}
            className="h-10 flex-1 rounded-full bg-accent text-[13px] font-semibold text-accent-ink"
          >
            Start free trial
          </button>
          <button
            onClick={() => setPlusAsk(false)}
            className="h-10 flex-1 rounded-full border border-line2 text-[13px]"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );

  if (isMobile)
    return (
      <div className="flex min-h-screen flex-col">
        {header}
        {banner}
        <div className="flex flex-col gap-3 py-4">
          {queue}
          <div ref={frameBox} className="mx-3">
            {frameEl}
          </div>
          <div className="flex items-center justify-between gap-2 px-3">
            {pills}
            <button
              aria-label="Replay solve"
              onClick={replay}
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line2"
            >
              <RotateCcw size={16} strokeWidth={1.8} />
            </button>
          </div>
          <div
            role="progressbar"
            aria-label="Solve progress"
            aria-valuenow={v.pct}
            className="mx-3 h-[3px] shrink-0 overflow-hidden rounded-full bg-line2"
          >
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: v.pct + "%" }}
            />
          </div>
          <div className="sticky top-0 z-20 bg-bg/85 px-3 py-2 backdrop-blur-[8px]">{tabs}</div>
          <div className="px-3">{tabBody}</div>
          <div className="px-3">{drop}</div>
        </div>
        {footer}
        {dialog}
      </div>
    );

  return (
    <>
      {header}
      {banner}
      <div className="flex min-h-0 flex-1 gap-5 overflow-y-auto px-[22px] py-5">
        <div className="w-[235px] min-w-[220px] shrink-0">
          <p className="mb-2.5 text-[15px] font-semibold">Queue</p>
          {queue}
          {drop}
        </div>
        <div className="flex shrink-0 flex-col gap-3">
          {frameEl}
          {pills}
          <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: v.pct + "%" }}
              />
            </div>
            <span className="font-mono text-[12px]">{v.pct}%</span>
            <button
              onClick={replay}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line2 px-3.5 text-[13px] hover:bg-raised"
            >
              <RotateCcw size={14} strokeWidth={1.8} /> Replay solve
            </button>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {tabs}
          {tabBody}
        </div>
      </div>
      {footer}
      {dialog}
    </>
  );
}
