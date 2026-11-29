import { Fragment, type CSSProperties } from "react";
import { NOTE_PAPER, OBSERVING_NOTE as N, noteLayout } from "@/lib/stellarindex-logic";
import { SolvedFrame } from "@/components/frame/SolvedFrame";

export type NoteField = "title" | 0 | 1;
export type NoteEdits = {
  title: string;
  body: string[];
  onInput: (field: NoteField, text: string) => void;
  onCommit: (field: NoteField, text: string) => void;
};

/** `*Maia*` → italic. */
function rich(t: string) {
  return t
    .split(/\*(.+?)\*/)
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));
}

const SCREEN = {
  surface: "var(--cover)",
  text: "var(--text)",
  muted: "var(--muted)",
  line: "var(--line)",
  accent: "var(--accent)",
  chip: "var(--chip)",
};

export function ObservingNote({
  width,
  variant = "screen",
  pending = false,
  edits,
}: {
  width: number;
  variant?: "screen" | "paper";
  pending?: boolean;
  edits?: NoteEdits;
}) {
  const L = noteLayout(width);
  const c = variant === "paper" ? NOTE_PAPER : SCREEN;
  const editable = variant === "screen" && !!edits;
  const title = edits?.title ?? N.title;
  const body = edits?.body ?? N.body;
  const muted: CSSProperties = { color: c.muted };
  const ed = editable
    ? "rounded outline-hidden focus-visible:ring-2 focus-visible:ring-accent/50"
    : "";
  const edit = (field: NoteField) =>
    editable
      ? {
          contentEditable: true,
          suppressContentEditableWarning: true,
          spellCheck: true,
          onInput: (e: React.FormEvent<HTMLElement>) =>
            edits.onInput(field, e.currentTarget.innerText),
          onBlur: (e: React.FocusEvent<HTMLElement>) =>
            edits.onCommit(field, e.currentTarget.innerText.trim()),
        }
      : {};

  return (
    <article
      aria-label="Observing note"
      style={{
        width,
        padding: L.pad,
        background: c.surface,
        color: c.text,
        borderRadius: variant === "paper" ? 0 : 18,
        border: `1px solid ${c.line}`,
      }}
    >
      <div
        className="flex items-center justify-between gap-3 text-[12px] tracking-[.08em] uppercase"
        style={muted}
      >
        <span className="min-w-0 truncate">{N.header}</span>
        <span className="shrink-0">{N.number}</span>
      </div>
      <h2
        key={title}
        {...edit("title")}
        className={"mt-4 font-serif leading-[1.15] " + ed}
        style={{ fontSize: L.title }}
      >
        {title}
      </h2>
      <p className="mt-2 text-[13px]" style={muted}>
        {N.dateLine}
      </p>

      <dl
        className="mt-5 grid gap-2"
        style={{ gridTemplateColumns: `repeat(${L.condCols}, minmax(0, 1fr))` }}
      >
        {N.conditions.map((x) => (
          <div
            key={x.k}
            className="min-w-0 rounded-xl px-3 py-2.5"
            style={{
              background: c.chip,
              gridColumn: x.k === "Cloud" ? `span ${L.cloudSpan}` : undefined,
            }}
          >
            <dt className="text-[11px]" style={muted}>
              {x.k}
            </dt>
            <dd className="text-[15px] font-semibold">{x.v}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {N.gear.map((g) => (
          <li
            key={g.k}
            className="rounded-full px-3 py-1 text-[12px]"
            style={{ background: c.chip }}
          >
            <span style={muted}>{g.k} · </span>
            {g.v}
          </li>
        ))}
      </ul>

      <div className={"mt-6 flex gap-6 " + (L.compact ? "flex-col" : "items-start")}>
        <figure className="shrink-0" style={{ width: L.frame }}>
          <div className="relative">
            <SolvedFrame
              size={L.frame}
              mode={pending ? "clean" : "solved"}
              hud={!pending}
              accent={variant === "paper" ? NOTE_PAPER.accent : "var(--accent)"}
            />
            {pending && (
              <span className="absolute top-3 left-3 rounded-full border border-warn bg-black/60 px-2.5 py-1 text-[12px] font-semibold text-warn">
                {N.pendingBadge}
              </span>
            )}
          </div>
          <figcaption className="mt-2 text-[12px]" style={muted}>
            {pending ? N.captionPending : N.caption}
          </figcaption>
        </figure>
        <dl className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[13px]">
          {N.meta.map((m) => {
            const wait = pending && m.fromSolve;
            return (
              <Fragment key={m.k}>
                <dt style={muted}>{m.k}</dt>
                <dd className={m.mono && !wait ? "font-mono" : ""} style={wait ? muted : undefined}>
                  {wait ? "pending" : m.v}
                </dd>
              </Fragment>
            );
          })}
        </dl>
      </div>

      <div
        className="mt-6 flex flex-col gap-4 font-serif"
        style={{ fontSize: L.bodySize, lineHeight: L.bodyLine }}
      >
        {body.map((p, i) => {
          return (
            <p key={i + ":" + p} {...edit(i as 0 | 1)} className={ed}>
              {rich(p)}
            </p>
          );
        })}
      </div>

      <h3 className="mt-7 font-serif text-[20px]">{N.nextTitle}</h3>
      <ul className="mt-2 list-disc pl-5 text-[15px] leading-[1.6]">
        {N.next.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <p className="mt-7 font-serif text-[18px] italic">{N.signature}</p>
      <p className="mt-3 text-[12px]" style={muted}>
        {N.footer}
      </p>
    </article>
  );
}
