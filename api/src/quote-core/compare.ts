import { computeTotal } from './totals.js';
import type {
  LineInputType,
  QuoteLineInput,
  TemplateLine,
} from './quote-core.types.js';

export interface CompareQuote {
  quoteId: string;
  lines: QuoteLineInput[];
  validUntil: Date;
}

export interface CompareCell {
  quoteId: string;
  amountCentavos?: number;
  quantity?: number;
  dateValue?: string;
  /** True for a money line quoted as 0. */
  notApplicable: boolean;
}

export interface CompareRow {
  templateLineId: string;
  key: string;
  inputType: LineInputType;
  cells: CompareCell[];
}

export interface CompareTotal {
  quoteId: string;
  totalCentavos: number;
  expired: boolean;
}

export interface Comparison {
  rows: CompareRow[];
  totals: CompareTotal[];
}

/** Data only: one row per template line, one total per quote. No ranking. */
export function compareQuotes(
  templateLines: TemplateLine[],
  quotes: CompareQuote[],
  now: Date,
): Comparison {
  const rows = [...templateLines]
    .sort((a, b) => a.position - b.position)
    .map((tl) => ({
      templateLineId: tl.id,
      key: tl.key,
      inputType: tl.inputType,
      cells: quotes.map((q): CompareCell => {
        const line = q.lines.find((l) => l.templateLineId === tl.id);
        return {
          quoteId: q.quoteId,
          amountCentavos: line?.amountCentavos,
          quantity: line?.quantity,
          dateValue: line?.dateValue,
          notApplicable: tl.inputType === 'money' && line?.amountCentavos === 0,
        };
      }),
    }));

  const totals = quotes.map((q) => ({
    quoteId: q.quoteId,
    totalCentavos: computeTotal(templateLines, q.lines),
    expired: now.getTime() > q.validUntil.getTime(),
  }));

  return { rows, totals };
}
