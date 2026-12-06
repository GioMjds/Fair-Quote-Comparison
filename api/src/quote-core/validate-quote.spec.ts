import { validateQuote } from './validate-quote.js';
import type { QuoteLineInput, TemplateLine } from './quote-core.types.js';

const template: TemplateLine[] = [
  { id: 'm1', key: 'labor', inputType: 'money', position: 1 },
  { id: 'm2', key: 'parts', inputType: 'money', position: 2 },
  { id: 'q1', key: 'units', inputType: 'quantity', position: 3 },
  { id: 'd1', key: 'valid_until', inputType: 'date', position: 4 },
];

const now = new Date('2026-12-06T04:00:00.000Z'); // 12:00 on 6 Dec in Manila

function valid(): QuoteLineInput[] {
  return [
    { templateLineId: 'm1', amountCentavos: 150_000 },
    { templateLineId: 'm2', amountCentavos: 0 },
    { templateLineId: 'q1', quantity: 2 },
    { templateLineId: 'd1', dateValue: '2026-12-31' },
  ];
}

function codes(lines: QuoteLineInput[], t = template) {
  const result = validateQuote(t, lines, now);
  return result.ok ? [] : result.errors.map((e) => e.code);
}

describe('validateQuote', () => {
  it('accepts a valid quote with a 0 money line and returns validUntil', () => {
    const result = validateQuote(template, valid(), now);
    expect(result).toEqual({
      ok: true,
      validUntil: new Date('2026-12-31T15:59:59.999Z'),
    });
  });

  it('accepts a valid_until of today in Manila', () => {
    const lines = valid().map((l) =>
      l.templateLineId === 'd1' ? { ...l, dateValue: '2026-12-06' } : l,
    );
    expect(validateQuote(template, lines, now).ok).toBe(true);
  });

  it('reports a missing line with its id', () => {
    const lines = valid().filter((l) => l.templateLineId !== 'm2');
    expect(validateQuote(template, lines, now)).toEqual({
      ok: false,
      errors: [{ code: 'MISSING_LINE', templateLineId: 'm2' }],
    });
  });

  it('reports an unknown line', () => {
    const lines = [...valid(), { templateLineId: 'zzz', amountCentavos: 1 }];
    expect(codes(lines)).toEqual(['UNKNOWN_LINE']);
  });

  it('reports a duplicate line once', () => {
    const lines = [...valid(), { templateLineId: 'm1', amountCentavos: 5 }];
    expect(codes(lines)).toEqual(['DUPLICATE_LINE']);
  });

  it('rejects a field that does not match the input type', () => {
    const lines = valid().map((l) =>
      l.templateLineId === 'm1' ? { ...l, quantity: 1 } : l,
    );
    expect(codes(lines)).toEqual(['WRONG_FIELD']);
  });

  it('rejects a line with its own field missing', () => {
    const lines = valid().map((l) =>
      l.templateLineId === 'q1' ? { templateLineId: 'q1' } : l,
    );
    expect(codes(lines)).toEqual(['WRONG_FIELD']);
  });

  it.each([1.5, -1, NaN, Infinity])('rejects an invalid amount %s', (bad) => {
    const lines = valid().map((l) =>
      l.templateLineId === 'm1' ? { ...l, amountCentavos: bad } : l,
    );
    expect(codes(lines)).toEqual(['INVALID_AMOUNT']);
  });

  it('rejects a negative quantity', () => {
    const lines = valid().map((l) =>
      l.templateLineId === 'q1' ? { ...l, quantity: -2 } : l,
    );
    expect(codes(lines)).toEqual(['INVALID_AMOUNT']);
  });

  it('rejects a valid_until before today in Manila', () => {
    const lines = valid().map((l) =>
      l.templateLineId === 'd1' ? { ...l, dateValue: '2026-12-05' } : l,
    );
    expect(codes(lines)).toEqual(['VALID_UNTIL_DATE']);
  });

  it('rejects a malformed valid_until', () => {
    const lines = valid().map((l) =>
      l.templateLineId === 'd1' ? { ...l, dateValue: '31/12/2026' } : l,
    );
    expect(codes(lines)).toEqual(['WRONG_FIELD']);
  });

  it('collects every error at once', () => {
    const lines: QuoteLineInput[] = [
      { templateLineId: 'm1', amountCentavos: -5 },
      { templateLineId: 'zzz', amountCentavos: 1 },
      { templateLineId: 'd1', dateValue: '2026-12-05' },
    ];
    expect(codes(lines).sort()).toEqual(
      [
        'INVALID_AMOUNT',
        'MISSING_LINE',
        'MISSING_LINE',
        'UNKNOWN_LINE',
        'VALID_UNTIL_DATE',
      ].sort(),
    );
  });

  it('rejects a template with no date line', () => {
    const t = template.filter((l) => l.inputType !== 'date');
    expect(codes(valid(), t)).toEqual(['INVALID_TEMPLATE']);
  });

  it('rejects a template with two date lines', () => {
    const t: TemplateLine[] = [
      ...template,
      { id: 'd2', key: 'other_date', inputType: 'date', position: 5 },
    ];
    expect(codes(valid(), t)).toEqual(['INVALID_TEMPLATE']);
  });
});
