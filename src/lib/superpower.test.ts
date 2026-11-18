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

import { JJK_POWERS, MHA_POWERS, makeListGenerator } from "./anime-powers";
describe("anime modes", () => {
  it("jjk mythic roll gives a mythic jjk power", () => {
    const p = makeListGenerator(JJK_POWERS)(() => 0.999);
    expect(p.rarity).toBe("mythic");
    expect(JJK_POWERS.mythic.map((e) => e[0])).toContain(p.name);
  });
  it("mha common roll gives a common mha quirk", () => {
    const p = makeListGenerator(MHA_POWERS)(() => 0);
    expect(MHA_POWERS.common.map((e) => e[0])).toContain(p.name);
  });
});
