import { describe, expect, it } from "vitest";
import { generateSuperpower, RANDOM_BASE_POWERS, RARITY_WEIGHTS, rollRarity } from "./superpower";

describe("superpower rarity", () => {
  it("lowest roll is common", () => {
    expect(rollRarity(() => 0)).toBe("common");
  });
  it("highest roll is secret", () => {
    expect(rollRarity(() => 0.999)).toBe("secret");
  });
  it("a 99% roll is mythic, just below secret", () => {
    expect(rollRarity(() => 0.99)).toBe("mythic");
  });
  it("secret drops 0.5% of the time and mythic stays 2%", () => {
    expect(RARITY_WEIGHTS.secret).toBe(0.5);
    expect(RARITY_WEIGHTS.mythic).toBe(2);
    expect(Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0)).toBeCloseTo(100, 9);
  });
  it("always produces one of the four rarities with a name and description", () => {
    for (let i = 0; i < 200; i++) {
      const p = generateSuperpower();
      expect(["common", "rare", "legendary", "mythic", "secret", "transcendent"]).toContain(p.rarity);
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
    }
  });
});

import { JJK_POWERS, MHA_POWERS, ONE_PIECE_POWERS, makeListGenerator } from "./anime-powers";
describe("anime modes", () => {
  it("jjk mythic roll gives a mythic jjk power", () => {
    const p = makeListGenerator(JJK_POWERS)(() => 0.99);
    expect(p.rarity).toBe("mythic");
    expect(JJK_POWERS.mythic.map((e) => e[0])).toContain(p.name);
  });
  it("mha common roll gives a common mha quirk", () => {
    const p = makeListGenerator(MHA_POWERS)(() => 0);
    expect(MHA_POWERS.common.map((e) => e[0])).toContain(p.name);
  });
  it("one piece secret roll gives a secret devil fruit", () => {
    const p = makeListGenerator(ONE_PIECE_POWERS)(() => 0.999);
    expect(p.rarity).toBe("secret");
    expect(ONE_PIECE_POWERS.secret.map((e) => e[0])).toContain(p.name);
  });
  it("every mode has secret powers", () => {
    for (const list of [JJK_POWERS, MHA_POWERS, ONE_PIECE_POWERS]) expect(list.secret.length).toBeGreaterThan(0);
  });
});

describe("transcendent tier", () => {
  it("drops 0.05% of the time (1 in 2,000)", () => {
    expect(RARITY_WEIGHTS.transcendent).toBe(0.05);
    expect(Math.round(100 / RARITY_WEIGHTS.transcendent)).toBe(2000);
  });
  it("the very top roll is transcendent, just above secret", () => {
    expect(rollRarity(() => 0.9996)).toBe("transcendent");
    expect(rollRarity(() => 0.9994)).toBe("secret");
  });
  it("every mode has exactly 3 transcendent powers", () => {
    for (const list of [JJK_POWERS, MHA_POWERS, ONE_PIECE_POWERS, RANDOM_BASE_POWERS]) {
      expect(list.transcendent.length).toBe(3);
    }
  });
});
