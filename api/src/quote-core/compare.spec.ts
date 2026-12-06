import { compareQuotes, type CompareQuote } from './compare.js';
import type { TemplateLine } from './quote-core.types.js';

const template: TemplateLine[] = [
  { id: 'd1', key: 'valid_until', inputType: 'date', position: 3 },
  { id: 'm1', key: 'labor', inputType: 'money', position: 1 },
  { id: 'm2', key: 'parts', inputType: 'money', position: 2 },
];

const now = new Date('2026-12-06T04:00:00.000Z');

function quote(
  id: string,
  labor: number,
  parts: number,
  validUntil: Date,
): CompareQuote {
  return {
    quoteId: id,
    validUntil,
    lines: [
      { templateLineId: 'm1', amountCentavos: labor },
      { templateLineId: 'm2', amountCentavos: parts },
      { templateLineId: 'd1', dateValue: '2026-12-31' },
    ],
  };
}

describe('compareQuotes', () => {
  const live = new Date('2026-12-31T15:59:59.999Z');

  it('orders rows by template position and keeps quote order in cells', () => {
    const { rows } = compareQuotes(
      template,
      [quote('a', 100, 0, live), quote('b', 200, 50, live)],
      now,
    );
    expect(rows.map((r) => r.key)).toEqual(['labor', 'parts', 'valid_until']);
    expect(rows[0].cells.map((c) => c.quoteId)).toEqual(['a', 'b']);
    expect(rows[0].cells.map((c) => c.amountCentavos)).toEqual([100, 200]);
  });

  it('marks a money line of 0 as not applicable', () => {
    const { rows } = compareQuotes(template, [quote('a', 100, 0, live)], now);
    expect(rows[0].cells[0].notApplicable).toBe(false);
    expect(rows[1].cells[0].notApplicable).toBe(true);
  });

  it('computes one total per quote with no ranking', () => {
    const { totals } = compareQuotes(
      template,
      [quote('a', 100, 0, live), quote('b', 200, 50, live)],
      now,
    );
    expect(totals).toEqual([
      { quoteId: 'a', totalCentavos: 100, expired: false },
      { quoteId: 'b', totalCentavos: 250, expired: false },
    ]);
  });

  it('keeps an expired quote and flags it', () => {
    const past = new Date('2026-12-05T15:59:59.999Z');
    const { totals } = compareQuotes(
      template,
      [quote('old', 100, 0, past), quote('new', 100, 0, live)],
      now,
    );
    expect(totals.map((t) => t.expired)).toEqual([true, false]);
  });

  it('is not expired at the exact end-of-day instant, expired 1 ms later', () => {
    const end = new Date('2026-12-06T15:59:59.999Z');
    const q = [quote('a', 1, 1, end)];
    expect(compareQuotes(template, q, end).totals[0].expired).toBe(false);
    expect(
      compareQuotes(template, q, new Date(end.getTime() + 1)).totals[0].expired,
    ).toBe(true);
  });

  it('handles 10 quotes', () => {
    const quotes = Array.from({ length: 10 }, (_, i) =>
      quote(`q${i}`, i, 0, live),
    );
    const { rows, totals } = compareQuotes(template, quotes, now);
    expect(totals).toHaveLength(10);
    expect(rows[0].cells).toHaveLength(10);
  });
});
