import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Image, List, Upload } from "lucide-react";
import { journalSubline } from "@/lib/stellarindex-logic";
import type { JournalTab } from "@/lib/journal-search";
import { useStore } from "@/lib/store";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomSheet } from "@/components/ui/stellar";
import { cn } from "@/lib/utils";
import { ChallengeChip, NetChip, VisibilityToggle } from "./parts";
import { useEscClose } from "@/hooks/ui-hooks";
import { GearList, OpticsCard, RigGrid } from "./RigPanel";
import { SessionsList } from "./SessionsList";
import { MobileNote, NoteEditor } from "./NoteEditor";

type Props = {
  sessionsOpen: boolean;
  setSessionsOpen: (on: boolean) => void;
  tab: JournalTab;
  setTab: (t: JournalTab) => void;
};

const pillLink =
  "inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition";

function Desktop({ sessionsOpen, setSessionsOpen }: Props) {
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => setSessionsOpen(false);
  useEscClose(sessionsOpen, close, opener);
  return (
    <div className="flex h-[calc(100vh-52px)] min-h-[640px] flex-col">
      <header className="flex shrink-0 items-start justify-between gap-4 pb-3.5">
        <div className="min-w-0">
          <h1 className="font-display text-[32px] leading-tight font-medium">Journal</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <p className="text-[13px] text-muted">{journalSubline}</p>
            <ChallengeChip />
            <NetChip />
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
          <VisibilityToggle />
          <button
            ref={opener}
            aria-expanded={sessionsOpen}
            onClick={() => setSessionsOpen(!sessionsOpen)}
            className={cn(
              pillLink,
              "border font-normal",
              sessionsOpen ? "border-accent bg-accent-soft" : "border-line2 hover:bg-raised",
            )}
          >
            <List size={15} strokeWidth={1.8} /> Sessions
          </button>
          <Link
            to="/export"
            className={cn(pillLink, "border border-line2 font-normal hover:bg-raised")}
          >
            <Upload size={15} strokeWidth={1.8} /> Export
          </Link>
          <Link
            to="/import"
            className={cn(pillLink, "bg-accent text-accent-ink hover:brightness-110")}
          >
            <Image size={15} strokeWidth={1.8} /> Import images
          </Link>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 gap-5 pt-1.5">
        <aside
          aria-label="Rigs and gear"
          className="glass relative flex h-full min-h-0 max-w-[400px] flex-[1_1_340px] flex-col overflow-hidden rounded-[22px] border border-line"
        >
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <div className="flex flex-col gap-5">
              <RigGrid />
              <GearList />
            </div>
          </div>
          <OpticsCard />
          {sessionsOpen && (
            <div
              role="dialog"
              aria-label="Sessions"
              className="si-fade absolute inset-0 z-10 rounded-[22px] bg-solid p-4"
            >
              <SessionsList onClose={close} />
            </div>
          )}
        </aside>
        <NoteEditor />
      </div>
    </div>
  );
}

function Mobile({ sessionsOpen, setSessionsOpen, tab, setTab }: Props) {
  const nightVision = useStore((s) => s.prefs.nightVision);
  const setNightVision = useStore((s) => s.setNightVision);
  const round =
    "flex size-11 shrink-0 items-center justify-center rounded-full border border-line2 bg-raised";
  return (
    <div className="flex flex-col gap-4 pb-20">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="text-[12px] text-muted">{journalSubline.replace(" 2026", "")}</p>
          <h1 className="font-display text-[28px] leading-tight font-medium">Journal</h1>
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Sessions"
            aria-expanded={sessionsOpen}
            onClick={() => setSessionsOpen(true)}
            className={round}
          >
            <List size={18} strokeWidth={1.8} />
          </button>
          <button
            aria-label="Night vision"
            aria-pressed={nightVision}
            onClick={() => setNightVision(!nightVision)}
            className={cn(round, nightVision && "border-accent bg-accent-soft")}
          >
            <Eye size={18} strokeWidth={1.8} />
          </button>
        </div>
      </header>
      <div className="flex flex-wrap gap-2">
        <NetChip />
        <ChallengeChip />
      </div>
      <div className="sticky top-0 z-20 -mx-4 bg-bg/85 px-4 py-2 backdrop-blur-[8px]">
        <div
          role="tablist"
          aria-label="Journal"
          className="flex rounded-full bg-raised p-1 shadow-lg"
        >
          {(["gear", "note"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "h-10 flex-1 rounded-full text-[14px] font-semibold transition",
                tab === t ? "bg-accent-soft text-text" : "text-muted",
              )}
            >
              {t === "gear" ? "Gear" : "Note"}
            </button>
          ))}
        </div>
      </div>
      {tab === "gear" ? (
        <div className="flex flex-col gap-5">
          <RigGrid />
          <GearList mobile />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <VisibilityToggle full />
            <Link to="/export" className={cn(pillLink, "border border-line2 font-normal")}>
              <Upload size={15} strokeWidth={1.8} /> Export
            </Link>
          </div>
          <MobileNote />
        </div>
      )}
      <Link
        to="/import"
        className="fixed right-4 bottom-[94px] z-30 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-ink shadow-xl"
      >
        <Upload size={17} strokeWidth={1.8} /> Import images
      </Link>
      <BottomSheet open={sessionsOpen} onClose={() => setSessionsOpen(false)} label="Sessions">
        <div className="h-[740px] max-h-[80vh]">
          <SessionsList sheet />
        </div>
      </BottomSheet>
    </div>
  );
}

export function JournalScreen(p: Props) {
  const isMobile = useIsMobile();
  return isMobile ? <Mobile {...p} /> : <Desktop {...p} />;
}
