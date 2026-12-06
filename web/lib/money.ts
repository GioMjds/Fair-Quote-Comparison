const PHP = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

// Formats integer centavos from the API as Philippine pesos.
export function formatCentavos(centavos: number): string {
  return PHP.format(centavos / 100);
}

// Parses a peso amount typed by a person into integer centavos without floating point; null when invalid.
export function parsePesosToCentavos(input: string): number | null {
  const match = /^(\d{1,9})(?:\.(\d{0,2}))?$/.exec(
    input.replace(/[₱,\s]/g, ""),
  );
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
}
