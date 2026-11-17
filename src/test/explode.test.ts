import { describe, expect, it } from "vitest";
import { explodeAmount, explodePhase } from "@/lib/explode";

describe("Torq scroll disassembly", () => {
  it("starts fully assembled", () => {
    expect(explodeAmount(0)).toBe(0);
    expect(explodePhase(0)).toBe("intro");
  });
  it("is fully taken apart mid-scroll, showing all parts", () => {
    expect(explodeAmount(0.5)).toBe(1);
    expect(explodePhase(0.5)).toBe("apart");
  });
  it("reassembles by the end of the scroll", () => {
    expect(explodeAmount(1)).toBe(0);
    expect(explodePhase(1)).toBe("together");
  });
});
