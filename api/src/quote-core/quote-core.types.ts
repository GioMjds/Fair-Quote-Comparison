export type LineInputType = 'money' | 'quantity' | 'date';

export interface TemplateLine {
  id: string;
  key: string;
  inputType: LineInputType;
  position: number;
}

export interface QuoteLineInput {
  templateLineId: string;
  amountCentavos?: number;
  quantity?: number;
  dateValue?: string;
}

export type QuoteErrorCode =
  | 'MISSING_LINE'
  | 'UNKNOWN_LINE'
  | 'DUPLICATE_LINE'
  | 'WRONG_FIELD'
  | 'INVALID_AMOUNT'
  | 'INVALID_TEMPLATE'
  | 'VALID_UNTIL_DATE';

export interface QuoteError {
  code: QuoteErrorCode;
  templateLineId?: string;
}

export type ValidateResult =
  { ok: true; validUntil: Date } | { ok: false; errors: QuoteError[] };
