const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Sky · StellarIndex", or "Night of 13 Dec · StellarIndex" for an open night (YYYY-MM-DD). */
export function skyTitle(night?: string) {
  const m = night ? /^\d{4}-(\d{2})-(\d{2})$/.exec(night) : null;
  const mon = m ? MON[Number(m[1]) - 1] : undefined;
  return m && mon ? `Night of ${Number(m[2])} ${mon} · StellarIndex` : "Sky · StellarIndex";
}
