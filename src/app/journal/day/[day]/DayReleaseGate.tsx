"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { journalDays } from "@/data/journal";
import JournalHeader from "@/components/JournalHeader";
import PublishedDayPage from "./PublishedDayPage";

const JOURNAL_RELEASE_YEAR = 2026;

function hasOpened(day: number) {
  if (process.env.NODE_ENV === "development") return true;
  const now = new Date();
  return now.getFullYear() > JOURNAL_RELEASE_YEAR || (
    now.getFullYear() === JOURNAL_RELEASE_YEAR &&
    (now.getMonth() > 11 || (now.getMonth() === 11 && now.getDate() >= day))
  );
}

export default function DayReleaseGate({ day }: { day: number }) {
  const [opened, setOpened] = useState<boolean | null>(null);
  const entry = journalDays.find((item) => item.day === day);

  useEffect(() => setOpened(hasOpened(day)), [day]);

  if (!entry) return null;
  if (opened) return <PublishedDayPage entry={entry} />;

  const releaseLabel = `December ${day}`;
  return (
    <main className="journal-page">
      <JournalHeader />
      <section className="resource-card day-release-message" aria-live="polite" style={{ background: "radial-gradient(ellipse at 50% 0%, #fffdf6, #f6ead5 72%, #ead7b8)", border: "1px solid #d6b876", borderRadius: "1.2rem", boxShadow: "0 12px 35px rgb(79 32 18 / 10%), inset 0 0 0 5px rgb(255 255 255 / 55%)", color: "#2d211a", margin: "clamp(3rem, 9vh, 7rem) auto", maxWidth: "48rem", padding: "clamp(2rem, 6vw, 4rem)", textAlign: "center", width: "min(90vw, 48rem)" }}>
        <span className="day-release-date" style={{ color: "#a06a1f", fontFamily: "Georgia, serif", fontSize: ".9rem", fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase" }}>✦ &nbsp; {releaseLabel} &nbsp; ✦</span>
        <h1 style={{ color: "var(--burgundy)", fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.4rem)", fontStyle: "italic", fontWeight: 600, margin: "1rem 0" }}>{opened === null ? "Checking the release date" : "This reflection is still under wraps"}</h1>
        <p style={{ fontFamily: "Georgia, serif", fontSize: "1.15rem", lineHeight: 1.7, margin: "0 auto 1.6rem", maxWidth: "36rem" }}>
          {opened === null
            ? "One moment while we check the calendar."
            : `This day’s reflection, Scripture, and song will be available on ${releaseLabel}.`}
        </p>
        <Link href="/journal/" style={{ background: "linear-gradient(#870c18, #550710)", border: "1px solid #d6a341", borderRadius: "999px", color: "#fff4df", display: "inline-block", fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", padding: ".8rem 1.4rem", textDecoration: "none" }}>Return to the December Journey</Link>
      </section>
    </main>
  );
}
