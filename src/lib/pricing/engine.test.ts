import { describe, it, expect } from "vitest";
import { calculatePrice, toMeters } from "./engine";

describe("pricing", () => {
  it("converts mm to meters", () => {
    expect(toMeters(1000, "mm")).toBe(1);
    expect(toMeters(100, "cm")).toBe(1);
    expect(toMeters(2, "m")).toBe(2);
  });

  it("calculates banner area", () => {
    const res = calculatePrice(
      { serviceSlug: "banner", materialSlug: "vinyl", width: 3000, height: 2000,
        unit: "mm", quantity: 1, installation: false, design: false, lighting: false },
      { basePrice: 0, perM2: 50000, perUnit: 0, setupFee: 0 }
    );
    expect(res.areaM2).toBe(6);
    expect(res.total).toBe(300000);
  });
});
