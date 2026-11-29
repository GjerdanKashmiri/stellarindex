import { NOTE_STATUS, OBSERVING_NOTE } from "./stellarindex-logic";

const words = (t: string) => t.split(/\s+/).filter(Boolean).length;
const SEED_WORDS = Number(NOTE_STATUS.split(" ")[0]) || 412;
const SEED_EDITABLE =
  words(OBSERVING_NOTE.title) + OBSERVING_NOTE.body.reduce((n, p) => n + words(p), 0);
export const EDITED = NOTE_STATUS.split(" · ")[1] ?? "";

/** Live word count: the seed note is 412 words; edits to the title and body shift it. */
export function noteWordCount(title: string, body: string[]) {
  return SEED_WORDS - SEED_EDITABLE + words(title) + body.reduce((n, p) => n + words(p), 0);
}
