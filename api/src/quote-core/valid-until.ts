const MANILA_OFFSET_HOURS = 8; // Manila has no DST, so a fixed offset is safe.
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function parseDate(dateStr: string) {
  const match = DATE_PATTERN.exec(dateStr);
  if (!match) throw new Error(`Invalid date: ${dateStr}`);
  const [year, month, day] = [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
  ];
  const probe = new Date(Date.UTC(year, month - 1, day));
  const real =
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day;
  if (!real) throw new Error(`Invalid date: ${dateStr}`);
  return { year, month, day };
}

/** Last instant (23:59:59.999 Asia/Manila) of a YYYY-MM-DD calendar date. */
export function manilaEndOfDay(dateStr: string): Date {
  const { year, month, day } = parseDate(dateStr);
  return new Date(
    Date.UTC(year, month - 1, day, 24 - MANILA_OFFSET_HOURS - 1, 59, 59, 999),
  );
}

/** True when the date is today or later on the Manila calendar. */
export function isTodayOrLater(dateStr: string, now: Date): boolean {
  return manilaEndOfDay(dateStr).getTime() >= now.getTime();
}
