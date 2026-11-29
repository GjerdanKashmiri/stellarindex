export type JournalTab = "gear" | "note";
export type JournalSearch = { sessions?: true; tab?: JournalTab; rig?: string };

export function validateJournalSearch(search: Record<string, unknown>): JournalSearch {
  const out: JournalSearch = {};
  const s = search["sessions"];
  if (s === 1 || s === "1" || s === true) out.sessions = true;
  if (search["tab"] === "note" || search["tab"] === "gear") out.tab = search["tab"];
  const rig = search["rig"];
  if (typeof rig === "string" && /^[A-Z]$/.test(rig)) out.rig = rig;
  return out;
}
