import { create } from "zustand";
import {
  onAreaChange,
  quoteNext,
  type Area,
  type CommunityEvent,
  type QuoteAction,
  type QuoteState,
  RESET_TOAST,
  RESET_TOAST_MS,
  J_EMPTY,
  J_RIGS,
  NET_TIMING,
  SEED_FAVS,
  SEED_SESSION_RIGS,
  nextRigId,
  toggleGear,
  type ExportFormat,
  type GearCat,
  type RigSel,
} from "./stellarindex-logic";

export type Palette = "polar-night" | "violet-horizon" | "teal-meridian" | "observatory-amber";
export const PALETTES: Palette[] = [
  "polar-night",
  "violet-horizon",
  "teal-meridian",
  "observatory-amber",
];
export type NetworkState = "online" | "offline" | "syncing" | "done";

const PREFS_KEY = "stellarindex:prefs";
const COMMUNITY_KEY = "stellarindex:community";
const PLUS_KEY = "stellarindex:plus";
const RIGS_KEY = "stellarindex:rigs";
const SESSION_KEY = "stellarindex:session";

export function safeRead<T>(k: string): T | null {
  try {
    const raw = window.localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
export function safeWrite(k: string, v: unknown) {
  try {
    window.localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
}
function safeClear() {
  try {
    window.localStorage.clear();
  } catch {
    /* storage unavailable */
  }
}

type Prefs = { palette: Palette; nightVision: boolean; alert: boolean; welcome: boolean };
type Ui = { selectedNightKey: string; monthIndex: number; targetIndex: number; toast: string };
export type Community = {
  loc: string;
  liked: string[];
  pressed: string[];
  club: boolean;
  mine: CommunityEvent[];
};
export const LOC_IDS = ["BEG", "AUS", "CDU"];
type Plus = { trial: boolean };
export type Rigs = {
  rigs: Record<string, RigSel>;
  inSession: string[];
  activeRig: string;
  open: GearCat[];
};
export type Visibility = "private" | "public";
export type Session = {
  visibility: Visibility;
  favs: Record<string, boolean>;
  sessionsTab: "all" | "fav";
  formatToggles: string[];
  noteTitle: string | null;
  noteBody: (string | null)[];
  exportFormat: ExportFormat;
};
/** Import screen state (ImportState minus `offline`, which comes from the network). */
export type Imports = {
  file: number;
  stage?: number | undefined;
  obj?: string | undefined;
  pick?: string | null | undefined;
  deep?: boolean | undefined;
  rig?: string | undefined;
  ep?: string | undefined;
};
const EXPORT_IDS: ExportFormat[] = ["pdf", "md", "jpg", "reddit"];
const seedRigs = (): Rigs => ({
  rigs: JSON.parse(JSON.stringify(J_RIGS)) as Record<string, RigSel>,
  inSession: [...SEED_SESSION_RIGS],
  activeRig: "A",
  open: ["tel", "cam", "fil"],
});
const seedSession = (): Session => ({
  visibility: "private",
  favs: { ...SEED_FAVS },
  sessionsTab: "all",
  formatToggles: [],
  noteTitle: null,
  noteBody: [null, null],
  exportFormat: "pdf",
});
export type Quote = { state: QuoteState; winner: string };
const idleQuote = (): Quote => ({ state: "idle", winner: "" });

const seed = () => ({
  prefs: { palette: "polar-night", nightVision: false, alert: false, welcome: false } as Prefs,
  /** Community actions taken while offline; sent on reconnect. */
  queued: [] as string[],
  demoOpen: false,
  network: "online" as NetworkState,
  ui: { selectedNightKey: "", monthIndex: 0, targetIndex: 0, toast: "" } as Ui,
  // Filled by later screens.
  rigs: seedRigs(),
  session: seedSession(),
  imports: { file: 0 } as Imports,
  community: { loc: "BEG", liked: [], pressed: [], club: false, mine: [] } as Community,
  quote: idleQuote(),
  plus: { trial: false } as Plus,
});

type State = ReturnType<typeof seed> & {
  hydratePrefs: () => void;
  hydrateExtras: () => void;
  setPalette: (p: Palette) => void;
  setNightVision: (on: boolean) => void;
  setNetwork: (n: NetworkState) => void;
  setUi: (patch: Partial<Ui>) => void;
  setAlert: (on: boolean) => void;
  selectNight: (key: string) => void;
  setTarget: (i: number) => void;
  quoteAct: (a: QuoteAction) => void;
  changeArea: (next: Area) => void;
  showToast: (msg: string, ms?: number) => void;
  resetDemo: () => void;
  setLoc: (loc: string) => void;
  toggleLike: (id: string) => void;
  toggleEvent: (id: string) => void;
  setClub: (on: boolean) => void;
  postEvent: (e: CommunityEvent) => void;
  setTrial: (on: boolean) => void;
  hydrated: boolean;
  setActiveRig: (id: string) => void;
  toggleRigGear: (cat: GearCat, id: string) => void;
  removeFromSession: (id: string) => void;
  addToSession: (id: string) => void;
  newRig: () => void;
  toggleCat: (cat: GearCat) => void;
  setVisibility: (v: Visibility) => void;
  toggleFav: (id: string) => void;
  setSessionsTab: (t: "all" | "fav") => void;
  toggleFormat: (id: string) => void;
  setNote: (field: "title" | 0 | 1, text: string) => void;
  reconnect: () => void;
  goOffline: () => void;
  setWelcomeSeen: () => void;
  setDemoOpen: (on: boolean) => void;
  setImports: (patch: Partial<Imports>, replace?: boolean) => void;
  setExportFormat: (f: ExportFormat) => void;
};

/** Toast after reconnect: queued community actions win, else the forecast refresh. */
export const reconnectToast = (queued: number) =>
  queued > 0 ? `${queued} action${queued === 1 ? "" : "s"} sent` : "Forecast updated";

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
const strs = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

let toastTimer: ReturnType<typeof setTimeout> | undefined;
let netTimer: ReturnType<typeof setTimeout> | undefined;

function readRigs(v: Partial<Rigs> | null, base: Rigs): Rigs {
  if (!v || !v.rigs || typeof v.rigs !== "object") return base;
  const rigs: Record<string, RigSel> = {};
  for (const [k, r] of Object.entries(v.rigs)) {
    if (!/^[A-Z]$/.test(k) || !r || typeof r !== "object") continue;
    const sel = { ...J_EMPTY } as RigSel;
    for (const c of Object.keys(J_EMPTY) as GearCat[])
      sel[c] = strs((r as Record<string, unknown>)[c]);
    rigs[k] = sel;
  }
  if (!Object.keys(rigs).length) return base;
  const inSession = strs(v.inSession).filter((k) => k in rigs);
  if (!inSession.length) return base;
  const activeRig = v.activeRig && inSession.includes(v.activeRig) ? v.activeRig : inSession[0]!;
  const open = strs(v.open).filter((c): c is GearCat => c in J_EMPTY);
  return { rigs, inSession, activeRig, open };
}
function readSession(v: Partial<Session> | null, base: Session): Session {
  if (!v) return base;
  const favs: Record<string, boolean> = {};
  if (v.favs && typeof v.favs === "object")
    for (const [k, on] of Object.entries(v.favs)) if (on === true) favs[k] = true;
  const body = Array.isArray(v.noteBody) ? v.noteBody : [];
  const str = (x: unknown) => (typeof x === "string" ? x : null);
  return {
    visibility: v.visibility === "public" ? "public" : "private",
    favs: v.favs ? favs : base.favs,
    sessionsTab: v.sessionsTab === "fav" ? "fav" : "all",
    formatToggles: strs(v.formatToggles),
    noteTitle: str(v.noteTitle),
    noteBody: [str(body[0]), str(body[1])],
    exportFormat: EXPORT_IDS.includes(v.exportFormat as ExportFormat)
      ? (v.exportFormat as ExportFormat)
      : "pdf",
  };
}

export const useStore = create<State>((set, get) => {
  const rigsSet = (patch: Partial<Rigs>) => {
    set((s) => ({ rigs: { ...s.rigs, ...patch } }));
    safeWrite(RIGS_KEY, get().rigs);
  };
  const sessionSet = (patch: Partial<Session>) => {
    set((s) => ({ session: { ...s.session, ...patch } }));
    safeWrite(SESSION_KEY, get().session);
  };
  /** While offline, a community action is queued; undoing it removes it from the queue. */
  const queue = (id: string) => {
    if (get().network !== "offline") return;
    set((s) => ({ queued: toggle(s.queued, id) }));
  };
  return {
    ...seed(),
    hydrated: false,
    hydratePrefs: () => {
      const p = safeRead<Partial<Prefs>>(PREFS_KEY);
      if (!p) return;
      set((s) => ({
        prefs: {
          palette: p.palette && PALETTES.includes(p.palette) ? p.palette : s.prefs.palette,
          nightVision: typeof p.nightVision === "boolean" ? p.nightVision : s.prefs.nightVision,
          alert: typeof p.alert === "boolean" ? p.alert : s.prefs.alert,
          welcome: p.welcome === true,
        },
      }));
    },
    hydrateExtras: () => {
      const c = safeRead<Partial<Community>>(COMMUNITY_KEY);
      const pl = safeRead<Partial<Plus>>(PLUS_KEY);
      set((s) => ({
        community: c
          ? {
              loc: c.loc && LOC_IDS.includes(c.loc) ? c.loc : s.community.loc,
              liked: strs(c.liked),
              pressed: strs(c.pressed),
              club: c.club === true,
              mine: Array.isArray(c.mine) ? c.mine : [],
            }
          : s.community,
        plus: pl ? { trial: pl.trial === true } : s.plus,
        rigs: readRigs(safeRead<Partial<Rigs>>(RIGS_KEY), s.rigs),
        session: readSession(safeRead<Partial<Session>>(SESSION_KEY), s.session),
        hydrated: true,
      }));
    },
    setPalette: (palette) => {
      set((s) => ({ prefs: { ...s.prefs, palette } }));
      safeWrite(PREFS_KEY, get().prefs);
    },
    setNightVision: (nightVision) => {
      set((s) => ({ prefs: { ...s.prefs, nightVision } }));
      safeWrite(PREFS_KEY, get().prefs);
    },
    setAlert: (alert) => {
      set((s) => ({ prefs: { ...s.prefs, alert } }));
      safeWrite(PREFS_KEY, get().prefs);
    },
    selectNight: (key) => {
      if (key === get().ui.selectedNightKey) return;
      set((s) => ({ ui: { ...s.ui, selectedNightKey: key, targetIndex: 0 }, quote: idleQuote() }));
    },
    setTarget: (targetIndex) => set((s) => ({ ui: { ...s.ui, targetIndex }, quote: idleQuote() })),
    quoteAct: (a) =>
      set((s) => {
        const r = quoteNext(s.quote.state, a);
        return { quote: { state: r.state, winner: r.winner ?? s.quote.winner } };
      }),
    setNetwork: (network) =>
      set((s) => ({ network, queued: network === "offline" ? s.queued : [] })),
    setUi: (patch) => set((s) => ({ ui: { ...s.ui, ...patch } })),
    changeArea: (next) =>
      set((s) => ({
        ui: {
          ...s.ui,
          selectedNightKey: onAreaChange(next, { selectedKey: s.ui.selectedNightKey }).selectedKey,
        },
      })),
    showToast: (msg, ms = RESET_TOAST_MS) => {
      set((s) => ({ ui: { ...s.ui, toast: msg } }));
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => set((s) => ({ ui: { ...s.ui, toast: "" } })), ms);
    },
    setLoc: (loc) => {
      if (!LOC_IDS.includes(loc) || loc === get().community.loc) return;
      set((s) => ({ community: { ...s.community, loc } }));
      safeWrite(COMMUNITY_KEY, get().community);
    },
    toggleLike: (id) => {
      queue(id);
      set((s) => ({ community: { ...s.community, liked: toggle(s.community.liked, id) } }));
      safeWrite(COMMUNITY_KEY, get().community);
    },
    toggleEvent: (id) => {
      queue(id);
      set((s) => ({ community: { ...s.community, pressed: toggle(s.community.pressed, id) } }));
      safeWrite(COMMUNITY_KEY, get().community);
    },
    setClub: (club) => {
      set((s) => ({ community: { ...s.community, club } }));
      safeWrite(COMMUNITY_KEY, get().community);
    },
    postEvent: (e) => {
      queue(e.id);
      set((s) => ({
        community: {
          ...s.community,
          mine: [e, ...s.community.mine],
          pressed: [...s.community.pressed, e.id],
        },
      }));
      safeWrite(COMMUNITY_KEY, get().community);
    },
    setTrial: (trial) => {
      set({ plus: { trial } });
      safeWrite(PLUS_KEY, get().plus);
    },
    setActiveRig: (activeRig) => {
      if (!get().rigs.inSession.includes(activeRig)) return;
      rigsSet({ activeRig });
    },
    toggleRigGear: (cat, id) => {
      const r = get().rigs;
      const cur = r.rigs[r.activeRig];
      if (cur) rigsSet({ rigs: { ...r.rigs, [r.activeRig]: toggleGear(cur, cat, id) } });
    },
    removeFromSession: (id) => {
      const r = get().rigs;
      if (r.inSession.length <= 1) return;
      const inSession = r.inSession.filter((x) => x !== id);
      rigsSet({ inSession, activeRig: r.activeRig === id ? inSession[0]! : r.activeRig });
    },
    addToSession: (id) => {
      const r = get().rigs;
      if (!(id in r.rigs)) return;
      rigsSet({
        inSession: r.inSession.includes(id) ? r.inSession : [...r.inSession, id],
        activeRig: id,
      });
    },
    newRig: () => {
      const r = get().rigs;
      const id = nextRigId(r.rigs);
      rigsSet({
        rigs: { ...r.rigs, [id]: { ...J_EMPTY } as RigSel },
        inSession: [...r.inSession, id],
        activeRig: id,
        open: r.open.includes("tel") ? r.open : ["tel", ...r.open],
      });
    },
    toggleCat: (cat) => {
      const o = get().rigs.open;
      rigsSet({ open: o.includes(cat) ? o.filter((c) => c !== cat) : [...o, cat] });
    },
    setVisibility: (visibility) => sessionSet({ visibility }),
    toggleFav: (id) => {
      const favs = { ...get().session.favs };
      if (favs[id]) delete favs[id];
      else favs[id] = true;
      sessionSet({ favs });
    },
    setSessionsTab: (sessionsTab) => sessionSet({ sessionsTab }),
    toggleFormat: (id) => sessionSet({ formatToggles: toggle(get().session.formatToggles, id) }),
    setNote: (field, text) => {
      const s = get().session;
      if (field === "title") sessionSet({ noteTitle: text });
      else {
        const noteBody = [...s.noteBody];
        noteBody[field] = text;
        sessionSet({ noteBody });
      }
    },
    setImports: (patch, replace) =>
      set((s) => ({
        imports: replace
          ? ({ file: s.imports.file, ...patch } as Imports)
          : { ...s.imports, ...patch },
      })),
    setExportFormat: (exportFormat) => sessionSet({ exportFormat }),
    reconnect: () => {
      if (get().network !== "offline") return;
      if (netTimer) clearTimeout(netTimer);
      set({ network: "syncing" });
      netTimer = setTimeout(() => {
        const n = get().queued.length;
        set({ network: "done", queued: [] });
        get().showToast(reconnectToast(n), 2600);
        netTimer = setTimeout(() => set({ network: "online" }), NET_TIMING.doneMs);
      }, NET_TIMING.syncingMs);
    },
    goOffline: () => {
      if (netTimer) clearTimeout(netTimer);
      set({ network: "offline" });
    },
    setWelcomeSeen: () => {
      set((s) => ({ prefs: { ...s.prefs, welcome: true } }));
      safeWrite(PREFS_KEY, get().prefs);
    },
    setDemoOpen: (demoOpen) => set({ demoOpen }),
    resetDemo: () => {
      safeClear();
      const network = get().network; // offline flag comes from the URL, not stored data
      set({ ...seed(), network, hydrated: true });
      get().showToast(RESET_TOAST);
    },
  };
});
