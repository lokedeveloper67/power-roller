import { beforeEach, describe, expect, it } from "vitest";
import { addToCollection, getCollection } from "./collection";

describe("collection book", () => {
  beforeEach(() => window.localStorage.clear());

  it("a rolled power shows up as unlocked in its own mode only", () => {
    addToCollection("jjk", "Miracles (Haruta Shigemo)");
    expect(getCollection("jjk").has("Miracles (Haruta Shigemo)")).toBe(true);
    expect(getCollection("mha").has("Miracles (Haruta Shigemo)")).toBe(false);
  });

  it("powers never rolled stay locked", () => {
    expect(getCollection("random").size).toBe(0);
  });

  it("rolling the same power twice counts it once", () => {
    addToCollection("mha", "Decay (Shigaraki)");
    addToCollection("mha", "Decay (Shigaraki)");
    expect(getCollection("mha").size).toBe(1);
  });
});
