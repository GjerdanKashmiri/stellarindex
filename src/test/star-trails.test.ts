import { describe, expect, it } from "vitest";
import { buildStars, buildPaths } from "@/components/shell/starTrailsGeometry";
import { rotationSeconds, siderealFraction } from "@/lib/stellarindex-logic";

describe("star trails", () => {
  it("builds 1,001 stars grouped into at most 72 paths", () => {
    const stars = buildStars();
    expect(stars).toHaveLength(1001);
    expect(stars[1000]).toEqual({ r: 10, a: 2.2, cls: 2, col: 0 });
    expect(buildPaths(stars).length).toBeLessThanOrEqual(72);
  });
  it("first star is deterministic for seed 4471", () => {
    const s = buildStars()[0]!;
    expect({ cls: s.cls, r: Number(s.r.toFixed(3)), col: s.col }).toMatchSnapshot();
    expect(buildStars()[0]).toEqual(s);
  });
  it("rotation and sidereal fraction", () => {
    expect(rotationSeconds(1200)).toBeCloseTo(71.8, 1);
    const f = siderealFraction();
    expect(f).toBeGreaterThanOrEqual(0);
    expect(f).toBeLessThan(1);
  });
});
