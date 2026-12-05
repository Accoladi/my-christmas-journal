export const JOURNAL_RELEASE_YEAR = 2026;
export const JOURNAL_RELEASE_TIME_ZONE = "America/New_York";

export function hasJournalDayReleased(
  day: number,
  now = new Date(),
  isDevelopment = process.env.NODE_ENV === "development",
) {
  if (isDevelopment) return true;

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: JOURNAL_RELEASE_TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const date = Number(parts.find((part) => part.type === "day")?.value);

  if (year !== JOURNAL_RELEASE_YEAR) return year > JOURNAL_RELEASE_YEAR;
  if (month < 12) return false;
  if (month > 12) return true;
  return date >= day;
}

export function isJournalEntryAvailable(
  entry: { day: number; published: boolean },
  now = new Date(),
  isDevelopment = process.env.NODE_ENV === "development",
) {
  return entry.published && hasJournalDayReleased(entry.day, now, isDevelopment);
}
