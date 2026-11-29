import { create } from "zustand";
import { onAreaChange, type Area, RESET_TOAST, RESET_TOAST_MS } from "./stellarindex-logic";

export type Palette = "polar-night" | "violet-horizon" | "teal-meridian" | "observatory-amber";
export const PALETTES: Palette[] = ["polar-night", "violet-horizon", "teal-meridian", "observatory-amber"];
export type NetworkState = "online" | "offline" | "syncing";

const PREFS_KEY = "stellarindex:prefs";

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

type Prefs = { palette: Palette; nightVision: boolean };
type Ui = { selectedNightKey: string; monthIndex: number; toast: string };

const seed = () => ({
  prefs: { palette: "polar-night", nightVision: false } as Prefs,
  network: "online" as NetworkState,
  ui: { selectedNightKey: "", monthIndex: 0, toast: "" } as Ui,
  // Filled by later screens.
  rigs: {} as Record<string, unknown>,
  session: {} as Record<string, unknown>,
  imports: {} as Record<string, unknown>,
  community: {} as Record<string, unknown>,
  quote: {} as Record<string, unknown>,
  plus: {} as Record<string, unknown>,
});

type State = ReturnType<typeof seed> & {
  hydratePrefs: () => void;
  setPalette: (p: Palette) => void;
  setNightVision: (on: boolean) => void;
  setNetwork: (n: NetworkState) => void;
  setUi: (patch: Partial<Ui>) => void;
  changeArea: (next: Area) => void;
  showToast: (msg: string, ms?: number) => void;
  resetDemo: () => void;
};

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
      },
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
  setNetwork: (network) => set({ network }),
  setUi: (patch) => set((s) => ({ ui: { ...s.ui, ...patch } })),
  changeArea: (next) =>
    set((s) => ({ ui: { ...s.ui, selectedNightKey: onAreaChange(next, { selectedKey: s.ui.selectedNightKey }).selectedKey } })),
  showToast: (msg, ms = RESET_TOAST_MS) => {
    set((s) => ({ ui: { ...s.ui, toast: msg } }));
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => set((s) => ({ ui: { ...s.ui, toast: "" } })), ms);
  },
  resetDemo: () => {
    safeClear();
    const network = get().network; // offline flag comes from the URL, not stored data
    set({ ...seed(), network });
    get().showToast(RESET_TOAST);
  },
}));
