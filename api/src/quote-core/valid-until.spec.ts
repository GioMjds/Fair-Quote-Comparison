import { isTodayOrLater, manilaEndOfDay } from './valid-until.js';

describe('manilaEndOfDay', () => {
  it('returns 23:59:59.999 Manila, which is 15:59:59.999 UTC', () => {
    expect(manilaEndOfDay('2026-12-06').toISOString()).toBe(
      '2026-12-06T15:59:59.999Z',
    );
  });

  it('handles a year boundary', () => {
    expect(manilaEndOfDay('2026-12-31').toISOString()).toBe(
      '2026-12-31T15:59:59.999Z',
    );
  });

  it('rejects a malformed or impossible date', () => {
    expect(() => manilaEndOfDay('2026-13-01')).toThrow();
    expect(() => manilaEndOfDay('2026-02-30')).toThrow();
    expect(() => manilaEndOfDay('06/12/2026')).toThrow();
  });
});

describe('isTodayOrLater', () => {
  it('accepts today in Manila just before midnight', () => {
    expect(
      isTodayOrLater('2026-12-06', new Date('2026-12-06T15:59:59.999Z')),
    ).toBe(true);
  });

  it('rejects yesterday once Manila midnight has passed', () => {
    expect(
      isTodayOrLater('2026-12-06', new Date('2026-12-06T16:00:00.000Z')),
    ).toBe(false);
  });

  it('uses the Manila date, not the UTC date', () => {
    const now = new Date('2026-12-06T20:00:00.000Z'); // 04:00 on 7 Dec in Manila
    expect(isTodayOrLater('2026-12-07', now)).toBe(true);
    expect(isTodayOrLater('2026-12-06', now)).toBe(false);
  });

  it('accepts a future date', () => {
    expect(
      isTodayOrLater('2027-01-15', new Date('2026-12-06T00:00:00.000Z')),
    ).toBe(true);
  });
});
