import { describe, expect, it } from "vitest";
import { OWNER } from "@/config/owner";

describe("owner configuration", () => {
  it("uses the owner's exact card name", () => {
    expect(OWNER.cardName).toBe("inder01x");
    expect(OWNER.username).toBe("inder01x");
  });
  it("uses the exact membership ID", () => {
    expect(OWNER.memberId).toBe("M302-0001");
  });
});
