// DEMO ONLY. This is not a legal rule: the real ones are versioned data with a source (constitution, principle II).
// It exists to prove that one pure TypeScript module runs in the server loader and in the native bundles.

/** Adds `days` Monday-to-Friday days to an ISO date (YYYY-MM-DD). No holidays, no time zone: a demo. */
export function addWeekdays(startIso: string, days: number): string {
  const date = new Date(`${startIso}T00:00:00Z`);
  let left = days;
  while (left > 0) {
    date.setUTCDate(date.getUTCDate() + 1);
    const weekday = date.getUTCDay();
    if (weekday !== 0 && weekday !== 6) left -= 1;
  }
  return date.toISOString().slice(0, 10);
}
