import type { ExportFormat, ImportTab } from "./stellarindex-logic";

export type ImportSearch = { file?: number; tab?: ImportTab };
export function validateImportSearch(search: Record<string, unknown>): ImportSearch {
  const out: ImportSearch = {};
  const f = Number(search["file"]);
  if ([0, 1, 2].includes(f) && search["file"] !== "" && search["file"] !== undefined) out.file = f;
  const t = search["tab"];
  if (t === "result" || t === "rig" || t === "details") out.tab = t;
  return out;
}

export type ExportSearch = { format?: ExportFormat };
export function validateExportSearch(search: Record<string, unknown>): ExportSearch {
  const f = search["format"];
  return f === "pdf" || f === "md" || f === "jpg" || f === "reddit" ? { format: f } : {};
}
