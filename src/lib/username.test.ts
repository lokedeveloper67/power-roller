import { describe, expect, it } from "vitest";
import { validateUsername } from "./username";

describe("leaderboard usernames", () => {
  it("accepts a normal name", () => expect(validateUsername("alex fishstrong")).toBeNull());
  it("rejects names shorter than 3 characters", () => expect(validateUsername("ab")).not.toBeNull());
  it("rejects names longer than 20 characters", () => expect(validateUsername("a".repeat(21))).not.toBeNull());
  it("rejects symbols like emoji or @", () => expect(validateUsername("hero@1")).not.toBeNull());
});
