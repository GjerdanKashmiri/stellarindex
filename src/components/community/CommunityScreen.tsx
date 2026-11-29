import { useEffect, useMemo, useRef, useState } from "react";
import { CloudOff, Heart, MapPin } from "lucide-react";
import {
  CM_CATS,
  CM_COPY,
  CM_LOCS,
  CM_RANGES,
  RANGE_LABEL,
  draftToEvent,
  eventCard,
  featuredHeading,
  filterEvents,
  likesLabel,
  moreLabel,
  rankTone,
  rankedReports,
  scopesFor,
} from "@/lib/stellarindex-logic";
import { useStore } from "@/lib/store";
import type { CommunityTab } from "@/lib/community-search";
import { useIsMobile } from "@/hooks/use-mobile";
import { BackToTop, Segmented } from "@/components/ui/stellar";
import { tv } from "@/components/sky/tone";
import { cn } from "@/lib/utils";

type Report = ReturnType<typeof rankedReports>[number];
type Scope = { k: string; v?: string; label: string };

const TOAST_MS = 2600;
const PUBLIC_FOOTNOTE = CM_COPY.footnote.split(". ")[0] + ". Your session from 28 Nov is public.";
const QUEUED = " · sends when online";
const cache = new Map<string, Report[]>();
/** Memoised per location + scope so tab switches never rebuild the list. */
function reportsFor(loc: string, sc: Scope): Report[] {
  const k = loc + ":" + sc.k;
  let r = cache.get(k);
  if (!r) {
    r = rankedReports(sc);
    cache.set(k, r);
  }
  return r;
}

const pill = (on: boolean) =>
  cn(
    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition",
    on ? "border-accent bg-accent-soft text-text" : "border-line text-muted hover:text-text",
  );

function Radio<T extends string | number>({
  label,
  options,
  value,
  onChange,
  children,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  children?: React.ReactNode;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center gap-2">
      {options.map((o) => (
        <button
          key={String(o.id)}
          role="radio"
          aria-checked={o.id === value}
          onClick={() => onChange(o.id)}
          className={pill(o.id === value)}
        >
          {o.label}
        </button>
      ))}
      {children}
    </div>
  );
}

function ReportCard({ r }: { r: Report }) {
  const liked = useStore((s) => s.community.liked.includes(reportId(r)));
  const toggleLike = useStore((s) => s.toggleLike);
  const queued = useStore((s) => s.queued);
  const [open, setOpen] = useState(false);
  const chip = "inline-flex h-7 items-center rounded-full px-2.5 text-[12px]";
  return (
    <article className="rounded-[18px] border border-line bg-panel p-4">
      <p className="text-[12px] text-muted">
        <span className="font-semibold" style={{ color: tv(rankTone(r.rank)) }}>
          #{r.rank}
        </span>{" "}
        · Observing note · {r.place} · {r.date}
      </p>
      <h3 className="mt-1.5 font-serif text-[23px] leading-[1.25]">{r.title}</h3>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <span className={cn(chip, "border border-accent font-mono text-accent")}>{r.target}</span>
        {(r.gear as string[]).map((g) => (
          <span key={g} className={cn(chip, "bg-chip")}>
            {g}
          </span>
        ))}
        <span className={cn(chip, "bg-chip")}>Bortle {r.bortle}</span>
      </div>
      <p className="mt-3 font-serif text-[16px] leading-[1.6] text-text/90">{r.excerpt}</p>
      <button
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="mt-2 min-h-9 text-[13px] font-semibold text-accent"
      >
        {open ? "Less" : "Conditions"}
      </button>
      {open && (
        <dl className="mt-1 grid grid-cols-4 gap-2">
          {(r.stats as { k: string; v: string }[]).map((s) => (
            <div key={s.k} className="min-w-0">
              <dt className="truncate text-[11px] text-muted">{s.k}</dt>
              <dd className="text-[13px] font-semibold">{s.v}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="min-w-0 truncate text-[13px] text-muted italic">— {r.by}</p>
        <button
          aria-pressed={liked}
          aria-label={liked ? "Remove appreciation" : "Appreciate this session"}
          onClick={() => toggleLike(reportId(r))}
          className={cn(
            "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[13px]",
            liked ? "border-accent bg-accent-soft text-text" : "border-line text-muted",
          )}
        >
          <Heart size={15} strokeWidth={1.8} fill={liked ? "currentColor" : "none"} />
          {likesLabel(r.likes, liked)}
          {queued.includes(reportId(r)) && <span className="text-[11px] text-faint">{QUEUED}</span>}
        </button>
      </div>
    </article>
  );
}
const reportId = (r: Report) => r.rank + ":" + r.by + ":" + r.title;

function Featured({
  locId,
  listRef,
  si,
  setSi,
}: {
  locId: string;
  listRef: React.RefObject<HTMLDivElement | null>;
  si: number;
  setSi: (i: number) => void;
}) {
  const loc = CM_LOCS.find((l) => l.id === locId) ?? CM_LOCS[0]!;
  const scopes = scopesFor(loc) as Scope[];
  const isPublic = useStore((s) => s.session.visibility === "public");
  const [shown, setShown] = useState(10);
  const scope = scopes[si] ?? scopes[0]!;
  const list = reportsFor(locId, scope);
  const more = moreLabel(Math.min(shown, list.length), list.length);
  return (
    <div className="flex flex-col gap-4">
      <section className="nebula rounded-[18px] border border-line2 p-4">
        <p className="text-[14px] font-semibold">
          Tonight’s challenge <span className="text-muted">· Northern sky</span>
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {CM_COPY.challengeTiers.map((t) => (
            <div key={t.tier} className="min-w-0 rounded-xl border border-line bg-panel p-2.5">
              <p className="text-[11px] text-muted">{t.tier}</p>
              <p className="truncate text-[13px] font-semibold">{t.name}</p>
              <p className="text-[11px] text-muted">{t.count}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-muted">{CM_COPY.catchesLabel}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {CM_COPY.catches.map((c) => (
            <span
              key={c}
              className="inline-flex h-7 items-center rounded-full bg-chip px-2.5 text-[12px]"
            >
              {c}
            </span>
          ))}
        </div>
      </section>
      <div>
        <Radio
          label="Scope"
          options={scopes.map((s, i) => ({ id: i, label: s.label }))}
          value={si}
          onChange={(i) => {
            setSi(i);
            setShown(10);
            if (listRef.current) listRef.current.scrollTop = 0;
          }}
        />
        <p className="mt-2.5 text-[12px] text-muted">{featuredHeading(list.length, scope.label)}</p>
      </div>
      {list.slice(0, shown).map((r) => (
        <ReportCard key={reportId(r)} r={r} />
      ))}
      {more ? (
        <button
          onClick={() => setShown((n) => n + 10)}
          className="h-11 w-full rounded-full border border-line2 text-[14px] hover:bg-raised"
        >
          {more}
        </button>
      ) : (
        <p className="text-[12px] text-muted">{isPublic ? PUBLIC_FOOTNOTE : CM_COPY.footnote}</p>
      )}
    </div>
  );
}

function EventForm({ onDone }: { onDone: (posted: boolean) => void }) {
  const [d, setD] = useState({ title: "", cat: CM_CATS[0] ?? "", when: "", where: "", desc: "" });
  const postEvent = useStore((s) => s.postEvent);
  const showToast = useStore((s) => s.showToast);
  const [fTitle, fCat, fWhen, fWhere, fDesc] = CM_COPY.form.fields;
  const field = "mt-1 w-full rounded-xl border border-line2 bg-raised px-3 text-[14px] text-text";
  const lab = "block text-[12px] text-muted";
  return (
    <form
      aria-label={CM_COPY.form.title}
      className="rounded-[18px] border border-line bg-panel p-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!d.title.trim()) return;
        postEvent(draftToEvent(d, "m" + Date.now()));
        showToast("Event posted", TOAST_MS);
        onDone(true);
      }}
    >
      <p className="text-[14px] font-semibold">{CM_COPY.form.title}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={lab}>
          {fTitle}
          <input
            required
            autoFocus
            value={d.title}
            onChange={(e) => setD({ ...d, title: e.target.value })}
            className={cn(field, "h-11")}
          />
        </label>
        <label className={lab}>
          {fCat}
          <select
            value={d.cat}
            onChange={(e) => setD({ ...d, cat: e.target.value })}
            className={cn(field, "h-11")}
          >
            {CM_CATS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className={lab}>
          {fWhen}
          <input
            value={d.when}
            onChange={(e) => setD({ ...d, when: e.target.value })}
            className={cn(field, "h-11")}
          />
        </label>
        <label className={lab}>
          {fWhere}
          <input
            value={d.where}
            placeholder={CM_COPY.form.wherePlaceholder}
            onChange={(e) => setD({ ...d, where: e.target.value })}
            className={cn(field, "h-11")}
          />
        </label>
        <label className={cn(lab, "sm:col-span-2")}>
          {fDesc}
          <textarea
            rows={3}
            value={d.desc}
            onChange={(e) => setD({ ...d, desc: e.target.value })}
            className={cn(field, "py-2")}
          />
        </label>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="submit"
          disabled={!d.title.trim()}
          className="h-11 rounded-full bg-accent px-5 font-semibold text-accent-ink disabled:opacity-50"
        >
          {CM_COPY.form.post}
        </button>
        <button
          type="button"
          onClick={() => onDone(false)}
          className="h-11 rounded-full border border-line2 px-5 hover:bg-raised"
        >
          {CM_COPY.form.cancel}
        </button>
      </div>
    </form>
  );
}

function EventButton({
  open,
  onClick,
  btnRef,
}: {
  open: boolean;
  onClick: () => void;
  btnRef: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={btnRef}
      aria-expanded={open}
      onClick={onClick}
      className="inline-flex h-9 shrink-0 items-center rounded-full bg-accent px-3.5 text-[13px] font-semibold text-accent-ink"
    >
      + Event
    </button>
  );
}

function Events({
  locId,
  range,
  setRange,
  cat,
  setCat,
  form,
  setForm,
  plusRef,
  inlineButton,
}: {
  locId: string;
  range: number;
  setRange: (r: number) => void;
  cat: string;
  setCat: (c: string) => void;
  form: boolean;
  setForm: (on: boolean) => void;
  plusRef: React.RefObject<HTMLButtonElement | null>;
  inlineButton: boolean;
}) {
  const mine = useStore((s) => s.community.mine);
  const pressed = useStore((s) => s.community.pressed);
  const toggleEvent = useStore((s) => s.toggleEvent);
  const club = useStore((s) => s.community.club);
  const setClub = useStore((s) => s.setClub);
  const showToast = useStore((s) => s.showToast);
  const queued = useStore((s) => s.queued);
  const { list } = filterEvents(locId, mine, range, cat);

  const closeForm = () => {
    setForm(false);
    requestAnimationFrame(() => plusRef.current?.focus());
  };
  const closeRef = useRef(closeForm);
  closeRef.current = closeForm;
  useEffect(() => {
    if (!form) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [form]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2.5">
        <Radio
          label="Within"
          options={CM_RANGES.map((r) => ({ id: r, label: RANGE_LABEL(r) }))}
          value={range}
          onChange={setRange}
        >
          {inlineButton && (
            <EventButton
              open={form}
              btnRef={plusRef}
              onClick={() => (form ? closeForm() : setForm(true))}
            />
          )}
        </Radio>
        <Radio
          label="Category"
          options={["All", ...CM_CATS].map((c) => ({ id: c, label: c }))}
          value={cat}
          onChange={setCat}
        />
      </div>
      <section className="rounded-[18px] border border-line bg-panel p-4">
        <p className="text-[14px] font-semibold">{CM_COPY.club.title}</p>
        <p className="mt-1 text-[13px] text-muted">{CM_COPY.club.body}</p>
        {club ? (
          <p className="mt-2.5 text-[13px] text-good">{CM_COPY.club.on}</p>
        ) : (
          <button
            onClick={() => {
              setClub(true);
              showToast("Club tools are on", TOAST_MS);
            }}
            className="mt-3 h-10 rounded-full border border-line2 px-4 text-[13px] hover:bg-raised"
          >
            {CM_COPY.club.button}
          </button>
        )}
      </section>
      {form && (
        <EventForm
          onDone={(posted) => {
            if (posted) setCat("All");
            closeForm();
          }}
        />
      )}
      {list.length === 0 && (
        <p className="py-6 text-center text-[13px] text-muted">{CM_COPY.empty}</p>
      )}
      {list.map((e) => {
        const on = pressed.includes(e.id);
        const c = eventCard(e, on);
        return (
          <article key={e.id} className="rounded-[18px] border border-line bg-panel p-4">
            <p className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
              <span
                className={cn(
                  "inline-flex h-6 items-center rounded-full px-2.5 text-[12px] font-semibold",
                  c.catFilled ? "bg-chip" : "border border-line2",
                )}
                style={{ color: tv(c.catTone) }}
              >
                {c.cat}
              </span>
              {c.when}
            </p>
            <h3 className="mt-2 text-[16px] font-semibold">{c.title}</h3>
            <p className="mt-0.5 text-[12px] text-muted">{c.where}</p>
            <p className="mt-2 text-[13px] leading-[1.5]">{c.desc}</p>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <p className="min-w-0 text-[12px] text-muted">{c.countLine}</p>
              <button
                aria-pressed={on}
                onClick={() => {
                  toggleEvent(e.id);
                  if (!on && c.button.startsWith("Get ticket"))
                    showToast("Ticket bought — QR code saved to your journal (demo)", TOAST_MS);
                }}
                className={pill(on)}
              >
                {c.button}
                {queued.includes(e.id) && <span className="text-[11px] text-faint">{QUEUED}</span>}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CommunityScreen({
  tab,
  setTab,
  setLocParam,
}: {
  tab: CommunityTab;
  setTab: (t: CommunityTab) => void;
  setLocParam: (l: string) => void;
}) {
  const locId = useStore((s) => s.community.loc);
  const setLoc = useStore((s) => s.setLoc);
  const mine = useStore((s) => s.community.mine);
  const offline = useStore((s) => s.network === "offline");
  const isMobile = useIsMobile();
  const listRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(100);
  const [cat, setCat] = useState("All");
  const [form, setForm] = useState(false);
  const plusRef = useRef<HTMLButtonElement>(null);
  const [scope, setScope] = useState({ loc: locId, i: 0 });
  const si = scope.loc === locId ? scope.i : 0;
  const loc = CM_LOCS.find((l) => l.id === locId) ?? CM_LOCS[0]!;
  const featuredCount = useMemo(() => {
    const scopes = scopesFor(loc) as Scope[];
    return reportsFor(locId, scopes[si] ?? scopes[0]!).length;
  }, [locId, loc, si]);
  const eventCount = filterEvents(locId, mine, range, "All").count;

  return (
    <div
      className={cn(
        "flex flex-col md:glass md:h-[calc(100vh-130px)] md:min-h-[640px] md:rounded-[22px] md:border md:border-line md:p-[22px]",
      )}
    >
      <div className="shrink-0">
        <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <h1 className="font-display text-[28px] leading-tight font-medium md:text-[30px]">
              {CM_COPY.title}
            </h1>
            <p className="mt-1 text-[13px] text-muted">{CM_COPY.subline}</p>
          </div>
          <label className="relative inline-flex h-10 shrink-0 items-center self-start">
            <span className="sr-only">Location</span>
            <MapPin
              size={16}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3 text-accent"
            />
            <select
              value={locId}
              onChange={(e) => {
                setLoc(e.target.value);
                setLocParam(e.target.value);
              }}
              className="h-10 rounded-full border border-line2 bg-raised pr-4 pl-9 text-[13px] text-text"
            >
              {CM_LOCS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        </header>
        {offline && (
          <div className="mt-4 flex gap-3 rounded-[14px] border border-warn p-3.5">
            <CloudOff size={18} strokeWidth={1.8} className="mt-0.5 shrink-0 text-warn" />
            <div className="min-w-0">
              <p className="text-[14px] font-semibold">{CM_COPY.offline.title}</p>
              <p className="mt-0.5 text-[13px] text-muted">{CM_COPY.offline.body}</p>
            </div>
          </div>
        )}
        <div className="mt-4 flex items-center justify-between gap-3">
          <Segmented
            label="Community"
            value={tab}
            onChange={(t) => {
              setTab(t);
              if (listRef.current) listRef.current.scrollTop = 0;
            }}
            options={[
              {
                id: "featured",
                label: <span className="text-[14px] font-semibold">Featured</span>,
                count: featuredCount,
              },
              {
                id: "events",
                label: <span className="text-[14px] font-semibold">Events</span>,
                count: eventCount,
              },
            ]}
          />
          {isMobile && tab === "events" && (
            <EventButton
              open={form}
              btnRef={plusRef}
              onClick={() => {
                if (form) {
                  setForm(false);
                  requestAnimationFrame(() => plusRef.current?.focus());
                } else setForm(true);
              }}
            />
          )}
        </div>
      </div>
      <div ref={listRef} className="mt-4 md:min-h-0 md:flex-1 md:overflow-y-auto md:pr-1">
        {tab === "featured" ? (
          <Featured
            key={locId}
            locId={locId}
            listRef={listRef}
            si={si}
            setSi={(i) => setScope({ loc: locId, i })}
          />
        ) : (
          <Events
            key={locId}
            locId={locId}
            range={range}
            setRange={setRange}
            cat={cat}
            setCat={setCat}
            form={form}
            setForm={setForm}
            plusRef={plusRef}
            inlineButton={!isMobile}
          />
        )}
      </div>
      <BackToTop {...(isMobile ? {} : { container: listRef })} />
    </div>
  );
}
