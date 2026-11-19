import { describe, expect, it } from "vitest";
import { spinSchedule } from "./spin";

describe("slot spin timing", () => {
  it("lasts between 2 and 3 seconds", () => {
    const total = spinSchedule().reduce((a, b) => a + b, 0);
    expect(total).toBeGreaterThanOrEqual(2000);
    expect(total).toBeLessThanOrEqual(3000);
  });
  it("starts fast and keeps slowing down", () => {
    const d = spinSchedule();
    expect(d[0]).toBeLessThan(60);
    for (let i = 1; i < d.length; i++) expect(d[i]!).toBeGreaterThanOrEqual(d[i - 1]!);
    expect(d.at(-1)!).toBeGreaterThan(200);
  });
});
