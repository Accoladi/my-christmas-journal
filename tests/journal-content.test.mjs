import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const parseExport = (path, exportName) => {
  const source = path === "src/data/journal.ts"
    ? read(path).replace(/dayLyrics11To15\[(\d+)\]/g, (_, day) =>
        JSON.stringify(parseExport("src/data/journal-content-11-15.ts", "dayLyrics11To15")[day]),
      ).replace(/dayLyrics(1[6-9]|20)/g, (_, day) => JSON.stringify(parseExport(`src/data/journal-content-${day}.ts`, `dayLyrics${day}`)))
    : read(path);
  const declaration = source.indexOf(`export const ${exportName}`);
  const start = source.indexOf("= ", declaration) + 2;
  const end = source.indexOf(";\n", start);
  return JSON.parse(source.slice(start, end));
};

test("journal data contains all 25 days", () => {
  const days = parseExport("src/data/journal.ts", "journalDays");
  assert.equal(days.length, 25);
  assert.deepEqual(days.map((entry) => entry.day), Array.from({ length: 25 }, (_, index) => index + 1));
  assert.equal(days.filter((entry) => entry.published).length, 20);
  assert.ok(days.slice(0, 20).every((entry) => entry.lyrics.length > 5));
  for (const entry of days.filter((entry) => entry.published)) {
    assert.ok(entry.songAudio, `Missing recording for Day ${entry.day}`);
    assert.ok(
      existsSync(new URL(`public/images/journal/days/songs/${encodeURIComponent(entry.songAudio)}`, root)),
      `Missing recording file for Day ${entry.day}`,
    );
  }
  assert.ok(days.slice(20).every((entry) => entry.published === false));
});

test("complete reflection data exists for Days 2–13", () => {
  const reflections = parseExport("src/data/reflections.ts", "dayReflections");
  const newReflections = parseExport("src/data/journal-content-11-15.ts", "dayReflections11To15");
  for (const day of Array.from({ length: 9 }, (_, index) => index + 2)) {
    assert.ok(Array.isArray(reflections[day]), `Missing reflection data for Day ${day}`);
    assert.ok(reflections[day].length > 20, `Reflection data for Day ${day} is unexpectedly short`);
  }
  for (const day of [11, 12, 13]) {
    assert.ok(newReflections[day]?.length > 20, `Missing reflection data for Day ${day}`);
  }
  const day16 = parseExport("src/data/journal-content-16.ts", "dayReflection16");
  assert.ok(day16.length > 200, "Day 16 reflection is unexpectedly short");
  assert.ok(day16.includes("Today's Prayer") && day16.includes("Before You Go"));
  for (const day of [17, 18, 19, 20]) {
    const reflection = parseExport(`src/data/journal-content-${day}.ts`, `dayReflection${day}`);
    assert.ok(reflection.length > 200, `Day ${day} reflection is unexpectedly short`);
    assert.ok(reflection.includes("A Christmas Prayer") && reflection.includes("Before You Go"));
  }
});

test("journal routes and artwork exist", () => {
  assert.ok(existsSync(new URL("src/app/journal/page.tsx", root)));
  assert.ok(existsSync(new URL("src/app/journal/day/1/page.tsx", root)));
  assert.ok(existsSync(new URL("src/app/journal/day/[day]/page.tsx", root)));
  for (const day of Array.from({ length: 10 }, (_, index) => index + 1)) {
    const folder = day === 1 ? `public/images/journal/day-1` : `public/images/journal/days/${day}`;
    assert.ok(existsSync(new URL(`${folder}/title-ribbon.png`, root)), `Missing title artwork for Day ${day}`);
    assert.ok(existsSync(new URL(`${folder}/song-banner.png`, root)), `Missing song artwork for Day ${day}`);
  }
  for (const day of [11, 12, 13]) {
    for (const image of ["hero.png", "song-cover.png", "title-ribbon.png"]) {
      assert.ok(existsSync(new URL(`public/images/journal/days/${day}/${image}`, root)), `Missing ${image} for Day ${day}`);
    }
  }
  for (const day of [17, 18, 19, 20]) {
    for (const image of ["hero.jpeg", "title-ribbon.png"]) {
      assert.ok(existsSync(new URL(`public/images/journal/days/${day}/${image}`, root)), `Missing ${image} for Day ${day}`);
    }
  }
  for (const day of [17, 18, 19, 20]) {
    assert.ok(existsSync(new URL(`public/images/journal/days/${day}/song-cover.png`, root)), `Missing song artwork for Day ${day}`);
  }
  for (const day of Array.from({ length: 15 }, (_, index) => index + 11)) {
    assert.ok(existsSync(new URL(`public/images/journal/future/day-${day}-title.png`, root)), `Missing future title artwork for Day ${day}`);
  }
});
