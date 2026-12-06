import type {
  LineInputType,
  QuoteError,
  QuoteLineInput,
  TemplateLine,
  ValidateResult,
} from './quote-core.types.js';
import { isTodayOrLater, manilaEndOfDay } from './valid-until.js';

const FIELD_FOR: Record<
  LineInputType,
  keyof Omit<QuoteLineInput, 'templateLineId'>
> = {
  money: 'amountCentavos',
  quantity: 'quantity',
  date: 'dateValue',
};

const FIELDS = ['amountCentavos', 'quantity', 'dateValue'] as const;

function isCount(n: unknown): boolean {
  return typeof n === 'number' && Number.isInteger(n) && n >= 0;
}

/** Checks one line against its template line. Returns validUntil for the date line. */
function checkLine(
  tl: TemplateLine,
  line: QuoteLineInput,
  now: Date,
  errors: QuoteError[],
): Date | undefined {
  const expected = FIELD_FOR[tl.inputType];
  const wrongField = FIELDS.some(
    (f) => (f === expected) === (line[f] === undefined),
  );
  if (wrongField) {
    errors.push({ code: 'WRONG_FIELD', templateLineId: tl.id });
    return undefined;
  }

  if (tl.inputType === 'date') {
    let end: Date;
    try {
      end = manilaEndOfDay(line.dateValue as string);
    } catch {
      errors.push({ code: 'WRONG_FIELD', templateLineId: tl.id });
      return undefined;
    }
    if (!isTodayOrLater(line.dateValue as string, now)) {
      errors.push({ code: 'VALID_UNTIL_DATE', templateLineId: tl.id });
      return undefined;
    }
    return end;
  }

  if (!isCount(line[expected])) {
    errors.push({ code: 'INVALID_AMOUNT', templateLineId: tl.id });
  }
  return undefined;
}

/** Validates a quote against its template. Collects every error, not just the first. */
export function validateQuote(
  templateLines: TemplateLine[],
  lines: QuoteLineInput[],
  now: Date,
): ValidateResult {
  const dateLines = templateLines.filter((l) => l.inputType === 'date');
  if (dateLines.length !== 1) {
    return { ok: false, errors: [{ code: 'INVALID_TEMPLATE' }] };
  }

  const byId = new Map(templateLines.map((l) => [l.id, l]));
  const seen = new Set<string>();
  const errors: QuoteError[] = [];
  let validUntil: Date | undefined;

  for (const line of lines) {
    const tl = byId.get(line.templateLineId);
    if (!tl) {
      errors.push({
        code: 'UNKNOWN_LINE',
        templateLineId: line.templateLineId,
      });
      continue;
    }
    if (seen.has(tl.id)) {
      errors.push({ code: 'DUPLICATE_LINE', templateLineId: tl.id });
      continue;
    }
    seen.add(tl.id);
    const end = checkLine(tl, line, now, errors);
    if (end) validUntil = end;
  }

  for (const tl of templateLines) {
    if (!seen.has(tl.id)) {
      errors.push({ code: 'MISSING_LINE', templateLineId: tl.id });
    }
  }

  if (errors.length > 0 || !validUntil) return { ok: false, errors };
  return { ok: true, validUntil };
}
