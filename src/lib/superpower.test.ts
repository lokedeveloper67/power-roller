import { describe, expect, it } from "vitest";
import { generateSuperpower, rollRarity } from "./superpower";

describe("superpower rarity", () => {
  it("lowest roll is common", () => {
    expect(rollRarity(() => 0)).toBe("common");
  });
  it("highest roll is mythic", () => {
    expect(rollRarity(() => 0.999)).toBe("mythic");
  });
  it("always produces one of the four rarities with a name and description", () => {
    for (let i = 0; i < 200; i++) {
      const p = generateSuperpower();
      expect(["common", "rare", "legendary", "mythic"]).toContain(p.rarity);
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
    }
  });
});
