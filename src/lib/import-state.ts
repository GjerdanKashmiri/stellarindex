import type { ImportState } from "./stellarindex-logic";
import type { Imports } from "./store";

export const DEEP_MS = 2200;

/** Drop keys whose value is undefined (exactOptionalPropertyTypes). */
export function toImportState(s: Imports, offline: boolean): ImportState {
  const out: Record<string, unknown> = { offline };
  for (const [k, v] of Object.entries(s)) if (v !== undefined) out[k] = v;
  return out as ImportState;
}
