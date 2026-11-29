import { ST_CLS, ST_LEN, ST_SEG } from "@/lib/stellarindex-logic";

export type Star = { r: number; a: number; cls: number; col: number };
export type TrailPath = {
  key: string;
  d: string;
  col: number;
  width: number;
  opacity: number;
  head: boolean;
};

const C = 1600;

export function buildStars(): Star[] {
  let s = 4471;
  const next = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646);
  const stars: Star[] = [];
  for (let i = 0; i < 1000; i++) {
    const b = next();
    const r = 18 + Math.sqrt(next()) * 1640;
    const a = next() * Math.PI * 2;
    const col = Math.floor(next() * 6);
    stars.push({ r, a, cls: b < 0.07 ? 2 : b < 0.3 ? 1 : 0, col });
  }
  stars.push({ r: 10, a: 2.2, cls: 2, col: 0 });
  return stars;
}

const pt = (r: number, a: number) =>
  `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;

export function buildPaths(stars: Star[]): TrailPath[] {
  const groups = new Map<string, TrailPath>();
  const add = (key: string, seg: string, base: Omit<TrailPath, "key" | "d">) => {
    const g = groups.get(key);
    if (g) g.d += seg;
    else groups.set(key, { key, d: seg, ...base });
  };
  for (const st of stars) {
    const c = ST_CLS[st.cls]!;
    for (let k = 0; k < 3; k++) {
      const a0 = st.a + ST_LEN * (1 - k / 3);
      const a1 = st.a + ST_LEN * (1 - (k + 1) / 3);
      const r = st.r.toFixed(2);
      add(`t${st.cls}-${st.col}-${k}`, `M${pt(st.r, a0)}A${r} ${r} 0 0 0 ${pt(st.r, a1)}`, {
        col: st.col,
        width: c.w,
        opacity: c.o * ST_SEG[k]!,
        head: false,
      });
    }
    add(`h${st.cls}-${st.col}`, `M${pt(st.r, st.a)}h0.01`, {
      col: st.col,
      width: c.w * 2.1,
      opacity: Math.min(1, c.o + 0.25),
      head: true,
    });
  }
  return [...groups.values()];
}

let cache: { stars: Star[]; paths: TrailPath[] } | null = null;
export function getTrailGeometry() {
  if (!cache) {
    const stars = buildStars();
    cache = { stars, paths: buildPaths(stars) };
  }
  return cache;
}
