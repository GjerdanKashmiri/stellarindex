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
} from "./stellarindex-logic";

export type Palette = "polar-night" | "violet-horizon" | "teal-meridian" | "observatory-amber";
export const PALETTES: Palette[] = [
  "polar-night",
  "violet-horizon",
  "teal-meridian",
  "observatory-amber",
];
export type NetworkState = "online" | "offline" | "syncing";

const PREFS_KEY = "stellarindex:prefs";
const COMMUNITY_KEY = "stellarindex:community";
const PLUS_KEY = "stellarindex:plus";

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

type Prefs = { palette: Palette; nightVision: boolean; alert: boolean };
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
export type Quote = { state: QuoteState; winner: string };
const idleQuote = (): Quote => ({ state: "idle", winner: "" });

const seed = () => ({
  prefs: { palette: "polar-night", nightVision: false, alert: false } as Prefs,
  network: "online" as NetworkState,
  ui: { selectedNightKey: "", monthIndex: 0, targetIndex: 0, toast: "" } as Ui,
  // Filled by later screens.
  rigs: {} as Record<string, unknown>,
  session: {} as Record<string, unknown>,
  imports: {} as Record<string, unknown>,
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
};

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
const strs = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useStore = create<State>((set, get) => ({
  ...seed(),
  hydratePrefs: () => {
    const p = safeRead<Partial<Prefs>>(PREFS_KEY);
    if (!p) return;
    set((s) => ({
      prefs: {
        palette: p.palette && PALETTES.includes(p.palette) ? p.palette : s.prefs.palette,
        nightVision: typeof p.nightVision === "boolean" ? p.nightVision : s.prefs.nightVision,
        alert: typeof p.alert === "boolean" ? p.alert : s.prefs.alert,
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
  setNetwork: (network) => set({ network }),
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
    set((s) => ({ community: { ...s.community, liked: toggle(s.community.liked, id) } }));
    safeWrite(COMMUNITY_KEY, get().community);
  },
  toggleEvent: (id) => {
    set((s) => ({ community: { ...s.community, pressed: toggle(s.community.pressed, id) } }));
    safeWrite(COMMUNITY_KEY, get().community);
  },
  setClub: (club) => {
    set((s) => ({ community: { ...s.community, club } }));
    safeWrite(COMMUNITY_KEY, get().community);
  },
  postEvent: (e) => {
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
  resetDemo: () => {
    safeClear();
    const network = get().network; // offline flag comes from the URL, not stored data
    set({ ...seed(), network });
    get().showToast(RESET_TOAST);
  },
}));
