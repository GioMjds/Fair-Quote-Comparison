import { computeTotal } from './totals.js';
import type { QuoteLineInput, TemplateLine } from './quote-core.types.js';

const template: TemplateLine[] = [
  { id: 'm1', key: 'labor', inputType: 'money', position: 1 },
  { id: 'm2', key: 'parts', inputType: 'money', position: 2 },
  { id: 'q1', key: 'units', inputType: 'quantity', position: 3 },
  { id: 'd1', key: 'valid_until', inputType: 'date', position: 4 },
];

describe('computeTotal', () => {
  it('sums money lines only', () => {
    const lines: QuoteLineInput[] = [
      { templateLineId: 'm1', amountCentavos: 150_000 },
      { templateLineId: 'm2', amountCentavos: 25_050 },
      { templateLineId: 'q1', quantity: 3 },
      { templateLineId: 'd1', dateValue: '2026-12-31' },
    ];
    expect(computeTotal(template, lines)).toBe(175_050);
  });

  it('returns 0 when every money line is not applicable', () => {
    const lines: QuoteLineInput[] = [
      { templateLineId: 'm1', amountCentavos: 0 },
      { templateLineId: 'm2', amountCentavos: 0 },
    ];
    expect(computeTotal(template, lines)).toBe(0);
  });

  it('returns 0 for no lines', () => {
    expect(computeTotal(template, [])).toBe(0);
  });

  it('ignores a line that is not in the template', () => {
    const lines: QuoteLineInput[] = [
      { templateLineId: 'zzz', amountCentavos: 999 },
    ];
    expect(computeTotal(template, lines)).toBe(0);
  });
});
