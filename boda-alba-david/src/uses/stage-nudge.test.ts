import { describe, expect, it } from "vitest";

import { rubberBand } from "./stage-nudge";

describe("rubberBand", () => {
  it("es 0 sin desplazamiento y conserva el signo", () => {
    expect(rubberBand(0, 14, 60)).toBe(0);
    expect(rubberBand(50, 14, 60)).toBeGreaterThan(0);
    expect(rubberBand(-50, 14, 60)).toBeLessThan(0);
  });

  it("crece con el gesto pero nunca supera el máximo", () => {
    expect(rubberBand(100, 14, 60)).toBeGreaterThan(rubberBand(30, 14, 60));
    expect(Math.abs(rubberBand(100000, 14, 60))).toBeLessThanOrEqual(14);
  });
});
