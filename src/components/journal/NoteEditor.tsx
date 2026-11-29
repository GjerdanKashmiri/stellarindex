import { useRef, useState } from "react";
import {
  Bold,
  Image,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Tag,
  Underline,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { FORMAT_TOOLBAR, NOTE_STATUS, OBSERVING_NOTE, TEXT_STYLES } from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import { BackToTop } from "@/components/ui/stellar";
import { ObservingNote, type NoteField } from "@/components/note/ObservingNote";
import { cn } from "@/lib/utils";
import { usePending, useWidth } from "./parts";

const ICONS: Record<string, LucideIcon> = {
  bold: Bold,
  italic: Italic,
  underline: Underline,
  strikethrough: Strikethrough,
  list: List,
  "list-ordered": ListOrdered,
  quote: Quote,
  link: LinkIcon,
  image: Image,
  tag: Tag,
  minus: Minus,
  "undo-2": Undo2,
  "redo-2": Redo2,
};
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;
const SEED_WORDS = Number(NOTE_STATUS.split(" ")[0]) || 412;
const SEED_EDITABLE =
  words(OBSERVING_NOTE.title) + OBSERVING_NOTE.body.reduce((n, p) => n + words(p), 0);
const EDITED = NOTE_STATUS.split(" · ")[1] ?? "";

/** Live word count: the seed note is 412 words; edits to the title and body shift it. */
export function noteWordCount(title: string, body: string[]) {
  return SEED_WORDS - SEED_EDITABLE + words(title) + body.reduce((n, p) => n + words(p), 0);
}

function useNote() {
  const s = useStore((st) => st.session);
  const setNote = useStore((st) => st.setNote);
  const title = s.noteTitle ?? OBSERVING_NOTE.title;
  const body = OBSERVING_NOTE.body.map((p, i) => s.noteBody[i] ?? p);
  const [draft, setDraft] = useState<{ title?: string; body: (string | undefined)[] }>({
    body: [],
  });
  const live = {
    title: draft.title ?? title,
    body: body.map((p, i) => draft.body[i] ?? p),
  };
  const field = (f: NoteField, text: string) =>
    setDraft((d) => {
      if (f === "title") return { ...d, title: text };
      const b = [...d.body];
      b[f] = text;
      return { ...d, body: b };
    });
  return {
    count: noteWordCount(live.title, live.body),
    edits: {
      title,
      body,
      onInput: field,
      onCommit: (f: NoteField, text: string) => {
        setNote(f, text);
        setDraft({ body: [] });
      },
    },
  };
}

export function Toolbar({ count, strip }: { count: number; strip?: boolean }) {
  const pressed = useStore((s) => s.session.formatToggles);
  const toggle = useStore((s) => s.toggleFormat);
  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      className={cn(
        "flex items-center gap-1",
        strip
          ? "si-fade-x snap-x overflow-x-auto px-3 py-1.5 [scrollbar-width:none]"
          : "flex-wrap border-b border-line px-2.5 py-2",
      )}
    >
      <label className="shrink-0 snap-start">
        <span className="sr-only">Text style</span>
        <select className="h-[38px] rounded-lg border border-line2 bg-raised px-2 text-[13px] text-text">
          {TEXT_STYLES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      {FORMAT_TOOLBAR.map((b, i) => {
        if (b === "sep")
          return <span key={i} aria-hidden className="mx-1 h-[22px] w-px shrink-0 bg-line2" />;
        const Icon = ICONS[b.icon] ?? Bold;
        const on = pressed.includes(b.id);
        return (
          <button
            key={b.id}
            aria-label={b.label}
            aria-pressed={on}
            onClick={() => toggle(b.id)}
            className={cn(
              "flex size-[38px] shrink-0 snap-start items-center justify-center rounded-lg transition",
              on ? "bg-accent-soft text-text" : "text-muted hover:bg-raised hover:text-text",
            )}
          >
            <Icon size={17} strokeWidth={1.8} />
          </button>
        );
      })}
      {!strip && (
        <span className="ml-auto shrink-0 pl-2 text-[12px] text-muted" aria-live="polite">
          {count} words · {EDITED}
        </span>
      )}
    </div>
  );
}

export function NoteEditor() {
  const pending = usePending();
  const { count, edits } = useNote();
  const scroll = useRef<HTMLDivElement>(null);
  const w = useWidth(scroll, 800);
  return (
    <section
      aria-label="Note editor"
      className="glass relative flex h-full min-h-0 min-w-0 flex-[999_1_560px] flex-col overflow-hidden rounded-[22px] border border-line"
    >
      <Toolbar count={count} />
      <div ref={scroll} className="min-h-0 flex-1 overflow-y-auto p-6">
        <div className="flex justify-center">
          <ObservingNote
            width={Math.min(800, Math.max(320, w - 48))}
            variant="screen"
            pending={pending}
            edits={edits}
          />
        </div>
      </div>
      <BackToTop container={scroll} />
    </section>
  );
}

export function MobileNote() {
  const pending = usePending();
  const { count, edits } = useNote();
  const box = useRef<HTMLDivElement>(null);
  const w = useWidth(box, 360);
  return (
    <div className="flex flex-col gap-3">
      <div className="-mx-4">
        <Toolbar count={count} strip />
      </div>
      <p className="text-[12px] text-muted" aria-live="polite">
        {count} words · {EDITED}
      </p>
      <div ref={box}>
        <ObservingNote width={w} variant="screen" pending={pending} edits={edits} />
      </div>
    </div>
  );
}
