import type { QuoteLineInput, TemplateLine } from './quote-core.types.js';

/** Sum of the money lines in centavos. Quantity and date lines never count. */
export function computeTotal(
  templateLines: TemplateLine[],
  lines: QuoteLineInput[],
): number {
  const moneyIds = new Set(
    templateLines.filter((l) => l.inputType === 'money').map((l) => l.id),
  );
  return lines.reduce(
    (sum, line) =>
      moneyIds.has(line.templateLineId)
        ? sum + (line.amountCentavos ?? 0)
        : sum,
    0,
  );
}
