import { LOC_IDS } from "./store";

export type CommunityTab = "featured" | "events";
export type CommunitySearch = { tab?: CommunityTab; loc?: string };

export function validateCommunitySearch(search: Record<string, unknown>): CommunitySearch {
  const out: CommunitySearch = {};
  if (search["tab"] === "events" || search["tab"] === "featured") out.tab = search["tab"];
  const loc = search["loc"];
  if (typeof loc === "string" && LOC_IDS.includes(loc)) out.loc = loc;
  return out;
}
