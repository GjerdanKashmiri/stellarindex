import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, Printer, X, type LucideIcon } from "lucide-react";
import {
  EXPORT_FORMATS,
  EXPORT_OPTIONS as O,
  exportText,
  type ExportFormat,
} from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { useIsMobile } from "@/hooks/use-mobile";
import { PlusBadge } from "@/components/ui/stellar";
import { ObservingNote } from "@/components/note/ObservingNote";
import { useWidth } from "@/hooks/ui-hooks";
import { cn } from "@/lib/utils";
import { copyText, downloadBlob, downloadUrl, printNote } from "./actions";

const ICONS: Record<string, LucideIcon> = {
  printer: Printer,
  download: Download,
  "external-link": ExternalLink,
};
const NOTE_W = 800;
const sel = "mt-1 h-10 w-full rounded-xl border border-line2 bg-raised px-3 text-[13px] text-text";

function Checkbox({
  label,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn("flex min-h-9 items-center gap-2.5 text-[13px]", disabled && "opacity-50")}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-[var(--accent)]"
      />
      {label}
    </label>
  );
}

export function ExportScreen({ onClose }: { onClose: () => void }) {
  const format = useStore((s) => s.session.exportFormat);
  const setFormat = useStore((s) => s.setExportFormat);
  const trial = useStore((s) => s.plus.trial);
  const showToast = useStore((s) => s.showToast);
  const isMobile = useIsMobile();
  const f = EXPORT_FORMATS.find((x) => x.id === format) ?? EXPORT_FORMATS[0]!;
  const [paper, setPaper] = useState<"A4" | "US Letter">("A4");
  const [printFriendly, setPrintFriendly] = useState(true);
  const [zip, setZip] = useState(false);
  const [yaml, setYaml] = useState(true);
  const [jpgW, setJpgW] = useState(O.jpg.width[0]!);
  const [theme, setTheme] = useState(true);
  const [sub, setSub] = useState(O.reddit.subreddits[0]!);
  const [title, setTitle] = useState(O.reddit.title);
  const [pro, setPro] = useState([false, false]);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const noteRef = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const boxW = useWidth(box, 640);
  const [noteH, setNoteH] = useState(0);
  const visualFmt = format === "pdf" || format === "jpg";
  useEffect(() => {
    const el = noteRef.current;
    if (!el) return;
    const read = () => setNoteH(el.offsetHeight);
    read();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [visualFmt, isMobile]);
  const text = exportText(format);

  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);

  const copy = async (t: string) => {
    if (await copyText(t)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const primary = async () => {
    if (format === "pdf") return printNote(paper, printFriendly);
    if (format === "md") {
      downloadBlob(new Blob([text], { type: "text/markdown;charset=utf-8" }), f.fileName);
      if (zip) showToast("Demo: image bundling is on in the full app", 2600);
      return;
    }
    if (format === "reddit") {
      await copyText(text);
      const url = `https://www.reddit.com/${sub}/submit?title=${encodeURIComponent(title)}`;
      window.open(url, "_blank", "noopener");
      return;
    }
    const node = noteRef.current?.querySelector("article");
    if (!node) return;
    setBusy(true);
    try {
      const { toJpeg } = await import("html-to-image");
      const w = parseInt(jpgW, 10) || 1600;
      const url = await toJpeg(node as HTMLElement, {
        quality: 0.92,
        pixelRatio: 2,
        canvasWidth: w / 2,
        canvasHeight: Math.round(((w / 2) * node.scrollHeight) / node.scrollWidth),
      });
      downloadUrl(url, f.fileName);
    } catch {
      showToast("Couldn’t render the image — try again", 2600);
    } finally {
      setBusy(false);
    }
  };

  const visual = format === "pdf" || format === "jpg";
  const noteW = isMobile ? 360 : NOTE_W;
  const scale = isMobile ? Math.min(1, (boxW - 24) / noteW) : 0.63;
  const preview = (
    <div
      ref={box}
      data-testid="export-preview"
      className={cn(
        "min-h-[320px] overflow-auto rounded-[14px] border border-line md:min-h-[480px]",
        !isMobile && "max-h-[560px]",
      )}
      style={{
        background: format === "pdf" ? "#2A2F3A" : visual ? "rgba(0,0,0,.25)" : "var(--raised)",
      }}
    >
      {visual ? (
        <div className="flex justify-center p-3 md:p-6">
          <div style={{ width: noteW * scale, height: noteH ? noteH * scale : "auto" }}>
            <div
              ref={noteRef}
              style={{
                width: noteW,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                boxShadow: format === "pdf" ? "0 10px 40px rgba(0,0,0,.5)" : undefined,
              }}
            >
              <ObservingNote
                width={noteW}
                variant={format === "pdf" || !theme ? "paper" : "screen"}
              />
            </div>
          </div>
        </div>
      ) : (
        <pre className="p-4 font-mono text-[12.5px] leading-[1.65] whitespace-pre-wrap">{text}</pre>
      )}
    </div>
  );
  const options = (
    <section aria-label="Options" className="rounded-[16px] border border-line bg-panel p-4">
      <p className="text-[13px] font-semibold">Options</p>
      <div className="mt-2 flex flex-col gap-2">
        {format === "pdf" && (
          <>
            <label className="text-[12px] text-muted">
              Paper
              <select
                className={sel}
                value={paper}
                onChange={(e) => setPaper(e.target.value as "A4")}
              >
                {O.pdf.paper.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <Checkbox
              label={O.pdf.printFriendly}
              checked={printFriendly}
              onChange={setPrintFriendly}
            />
          </>
        )}
        {format === "md" && (
          <>
            <Checkbox label={O.md.zip} checked={zip} onChange={setZip} />
            <Checkbox label={O.md.yaml} checked={yaml} onChange={setYaml} />
          </>
        )}
        {format === "jpg" && (
          <>
            <label className="text-[12px] text-muted">
              Width
              <select className={sel} value={jpgW} onChange={(e) => setJpgW(e.target.value)}>
                {O.jpg.width.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <Checkbox label={O.jpg.theme} checked={theme} onChange={setTheme} />
          </>
        )}
        {format === "reddit" && (
          <>
            <label className="text-[12px] text-muted">
              Subreddit
              <select className={sel} value={sub} onChange={(e) => setSub(e.target.value)}>
                {O.reddit.subreddits.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="text-[12px] text-muted">
              Post title
              <input className={sel} value={title} onChange={(e) => setTitle(e.target.value)} />
            </label>
          </>
        )}
      </div>
      <div className="mt-3 border-t border-line pt-3">
        <p className="flex items-center gap-2 text-[13px] font-semibold">
          {O.pro.title} <PlusBadge />
        </p>
        {O.pro.items.map((it, i) => (
          <Checkbox
            key={it}
            label={it}
            disabled={!trial}
            checked={trial && !!pro[i]}
            onChange={(v) => setPro(pro.map((p, j) => (j === i ? v : p)))}
          />
        ))}
      </div>
    </section>
  );
  const PIcon = ICONS[f.primaryIcon] ?? Download;
  const footer = (
    <footer
      className={cn(
        "flex shrink-0 items-center gap-3 border-t border-line bg-solid px-[22px] py-3.5",
        isMobile && "sticky bottom-0 flex-col",
      )}
    >
      <p className="min-w-0 flex-1 text-[12px] text-muted">{f.foot}</p>
      <div className={cn("flex gap-2", isMobile && "w-full")}>
        {!f.visual && (
          <button
            onClick={() => copy(text)}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line2 px-5 text-[14px]",
              isMobile && "flex-1",
            )}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy to clipboard"}
          </button>
        )}
        <button
          onClick={primary}
          disabled={busy}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-ink disabled:opacity-60",
            isMobile && "flex-1",
          )}
        >
          <PIcon size={16} strokeWidth={1.8} /> {f.primary}
        </button>
      </div>
    </footer>
  );
  const header = (
    <header className="flex shrink-0 items-start justify-between gap-3 border-b border-line px-[22px] py-[18px]">
      <div className="min-w-0">
        <h1 className="font-display text-[22px] leading-tight font-medium md:text-[26px]">
          Export note
        </h1>
        <p className="mt-0.5 text-[13px] text-muted">
          Exactly what is in the note — layout, image and text.
        </p>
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
  const printCopy = (
    <div className="si-print-only" aria-hidden>
      <ObservingNote width={NOTE_W} variant="paper" />
    </div>
  );
  const pick = (id: ExportFormat) => {
    setFormat(id);
    setCopied(false);
  };

  if (isMobile)
    return (
      <div className="flex min-h-screen flex-col">
        {header}
        <div className="flex flex-col gap-3 px-4 py-4">
          <div
            role="radiogroup"
            aria-label="Format"
            className="grid grid-cols-4 gap-1 rounded-[16px] bg-raised p-1"
          >
            {EXPORT_FORMATS.map((x) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={x.id === format}
                aria-label={x.label}
                onClick={() => pick(x.id)}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl py-2 text-[11px]",
                  x.id === format ? "bg-accent-soft text-text" : "text-muted",
                )}
              >
                <span className="font-mono text-[13px] font-semibold text-accent">{x.badge}</span>
                {x.short}
              </button>
            ))}
          </div>
          <p className="text-[12px] text-muted">{f.desc}</p>
          {preview}
          {options}
        </div>
        {footer}
        {printCopy}
      </div>
    );

  return (
    <>
      {header}
      <div className="flex min-h-0 flex-1 gap-5 overflow-y-auto px-[22px] py-5">
        <div className="flex w-[300px] min-w-[280px] shrink-0 flex-col gap-4">
          <div>
            <p className="text-[15px] font-semibold">Format</p>
            <div role="radiogroup" aria-label="Format" className="mt-2.5 flex flex-col gap-2">
              {EXPORT_FORMATS.map((x) => (
                <button
                  key={x.id}
                  role="radio"
                  aria-checked={x.id === format}
                  onClick={() => pick(x.id)}
                  className={cn(
                    "flex min-h-[60px] items-center gap-3 rounded-[14px] border px-3 text-left transition",
                    x.id === format
                      ? "border-accent bg-accent-soft"
                      : "border-line hover:bg-raised",
                  )}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-chip font-mono text-[13px] font-semibold text-accent">
                    {x.badge}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold">{x.label}</span>
                    <span className="block text-[12px] text-muted">{x.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          {options}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[15px] font-semibold">Preview · {f.preview}</p>
            <p className="truncate font-mono text-[12px] text-muted">{f.fileName}</p>
          </div>
          {preview}
        </div>
      </div>
      {footer}
      {printCopy}
    </>
  );
}
