import { SI_MONTHS } from "./stellarindex-logic";

/** A night key (YYYY-MM-DD) that falls inside the demo months, else "". */
export function parseNight(raw: unknown): string {
  if (typeof raw !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return "";
  const [y = 0, m = 0, d = 0] = raw.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return "";
  return SI_MONTHS.some((M) => M.y === y && M.m === m - 1) ? raw : "";
}

export const monthIndexOf = (nightKey: string) => {
  const [y = 0, m = 0] = nightKey.split("-").map(Number);
  return SI_MONTHS.findIndex((M) => M.y === y && M.m === m - 1);
};

export type SkySearch = { night?: string };
export function validateSkySearch(search: Record<string, unknown>): SkySearch {
  const night = parseNight(search["night"]);
  return night ? { night } : {};
}
