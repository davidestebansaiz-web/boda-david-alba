import { describe, expect, it } from "vitest";

import { computeViewportScale } from "./viewport-scale";

describe("computeViewportScale", () => {
  it("vale 1 en los tamaños de referencia", () => {
    expect(computeViewportScale(1280, 820)).toBeCloseTo(1);
    expect(computeViewportScale(390, 844)).toBeCloseTo(1);
  });

  it("crece en pantallas grandes y respeta los límites", () => {
    expect(computeViewportScale(2560, 1330)).toBeCloseTo(1330 / 820);
    expect(computeViewportScale(8000, 8000)).toBe(2.2);
    expect(computeViewportScale(800, 300)).toBe(0.75);
  });
});
