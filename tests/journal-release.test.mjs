import assert from "node:assert/strict";
import { test } from "node:test";
import { hasJournalDayReleased, isJournalEntryAvailable } from "../src/lib/journal-release.ts";

test("journal days release at midnight in Eastern time", () => {
  assert.equal(hasJournalDayReleased(1, new Date("2026-12-01T04:59:59.000Z"), false), false);
  assert.equal(hasJournalDayReleased(1, new Date("2026-12-01T05:00:00.000Z"), false), true);
  assert.equal(hasJournalDayReleased(3, new Date("2026-12-03T04:59:59.000Z"), false), false);
  assert.equal(hasJournalDayReleased(3, new Date("2026-12-03T05:00:00.000Z"), false), true);
});

test("December 17–20 each unlock on their own date", () => {
  for (const day of [17, 18, 19, 20]) {
    const entry = { day, published: true };
    assert.equal(isJournalEntryAvailable(entry, new Date(`2026-12-${day}T04:59:59.000Z`), false), false);
    assert.equal(isJournalEntryAvailable(entry, new Date(`2026-12-${day}T05:00:00.000Z`), false), true);
  }
});

test("development bypasses dates but still requires the entry to be published", () => {
  const beforeRelease = new Date("2026-11-20T12:00:00.000Z");
  assert.equal(hasJournalDayReleased(20, beforeRelease, true), true);
  assert.equal(isJournalEntryAvailable({ day: 5, published: true }, beforeRelease, true), true);
  assert.equal(isJournalEntryAvailable({ day: 11, published: false }, beforeRelease, true), false);
});

test("days remain available after the release year", () => {
  assert.equal(hasJournalDayReleased(25, new Date("2027-01-01T00:00:00.000Z"), false), true);
});
