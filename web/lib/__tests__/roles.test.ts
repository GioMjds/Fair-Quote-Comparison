import { describe, expect, test } from "bun:test";
import { gate, homeFor } from "@/lib/roles";

describe("homeFor", () => {
  test("sends each role to its home page", () => {
    expect(homeFor("homeowner")).toBe("/requests");
    expect(homeFor("contractor")).toBe("/contractor/jobs");
    expect(homeFor("admin")).toBe("/admin/contractors");
  });

  test("sends users without a role to onboarding", () => {
    expect(homeFor(null)).toBe("/onboarding");
  });
});

describe("gate", () => {
  test("allows the matching role and any role for shared pages", () => {
    expect(gate("homeowner", "homeowner")).toBeNull();
    expect(gate("admin", "any")).toBeNull();
  });

  test("sends users without a role to onboarding, even for shared pages", () => {
    expect(gate(null, "homeowner")).toBe("/onboarding");
    expect(gate(null, "any")).toBe("/onboarding");
  });

  test("sends the wrong role to its own home page", () => {
    expect(gate("contractor", "homeowner")).toBe("/contractor/jobs");
    expect(gate("homeowner", "admin")).toBe("/requests");
    expect(gate("admin", "contractor")).toBe("/admin/contractors");
  });
});
