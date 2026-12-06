import { describe, expect, test } from "bun:test";
import { formatCentavos, parsePesosToCentavos } from "@/lib/money";

describe("formatCentavos", () => {
  test("formats whole and fractional pesos", () => {
    expect(formatCentavos(180000)).toBe("₱1,800.00");
    expect(formatCentavos(308050)).toBe("₱3,080.50");
    expect(formatCentavos(1)).toBe("₱0.01");
  });

  test("formats zero", () => {
    expect(formatCentavos(0)).toBe("₱0.00");
  });
});

describe("parsePesosToCentavos", () => {
  test("parses plain and decimal amounts exactly", () => {
    expect(parsePesosToCentavos("1800")).toBe(180000);
    expect(parsePesosToCentavos("1800.5")).toBe(180050);
    expect(parsePesosToCentavos("0.29")).toBe(29);
    expect(parsePesosToCentavos("1.15")).toBe(115);
    expect(parsePesosToCentavos("19.99")).toBe(1999);
    expect(parsePesosToCentavos("0")).toBe(0);
    expect(parsePesosToCentavos("12.")).toBe(1200);
  });

  test("accepts commas, spaces and the peso sign", () => {
    expect(parsePesosToCentavos("₱ 1,234.56")).toBe(123456);
  });

  test("rejects invalid input", () => {
    for (const bad of ["", "abc", "-5", "1.234", ".5", "1e3", "1.2.3", "1234567890"]) {
      expect(parsePesosToCentavos(bad)).toBeNull();
    }
  });
});
