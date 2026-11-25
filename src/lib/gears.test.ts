import { beforeEach, describe, expect, it } from "vitest";
import { addRolledPower, canCraftGear, craftGear, equipGear, GEARS, getEquippedGear, readGearState } from "./gears";
import { getEffectiveWeights, rollRarity } from "./superpower";

describe("gears", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("defines exactly 10 gears ordered from weakest to strongest", () => {
    expect(GEARS).toHaveLength(10);
    for (let i = 1; i < GEARS.length; i++) {
      expect(GEARS[i]!.luckMultiplier).toBeGreaterThan(GEARS[i - 1]!.luckMultiplier);
      expect(GEARS[i]!.speedBonus).toBeGreaterThan(GEARS[i - 1]!.speedBonus);
    }
  });

  it("crafts a gear using rolled powers and equips it", () => {
    const first = GEARS[0]!;
    expect(canCraftGear(first, readGearState())).toBe(false);

    addRolledPower("common");
    addRolledPower("common");
    expect(canCraftGear(first, readGearState())).toBe(true);

    const next = craftGear(first.id);
    expect(next).not.toBeNull();
    expect(next!.crafted).toContain(first.id);
    expect(next!.stash.common).toBe(0);
    expect(getEquippedGear()?.id).toBe(first.id);

    equipGear(null);
    expect(getEquippedGear()).toBeNull();
  });

  it("increases rare+ odds when luck multiplier is greater than 1", () => {
    const base = getEffectiveWeights(1);
    const boosted = getEffectiveWeights(7);
    expect(boosted.transcendent).toBeGreaterThan(base.transcendent);
    expect(boosted.common).toBeLessThan(base.common);
    // A roll that would be common at 1x luck becomes rare+ at 7x luck
    expect(rollRarity(() => 0.3, 1)).toBe("common");
    expect(rollRarity(() => 0.3, 7)).not.toBe("common");
  });
});