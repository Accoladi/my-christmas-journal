import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { journalDays } from "@/data/journal";
import JournalHeader from "@/components/JournalHeader";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "The Journal | My Christmas Journal",
  description: "Explore all 25 days of Randall Bayne's Christmas journal.",
};

const featuredDays = journalDays.slice(0, 2);
const lockedDays = Array.from({ length: 23 }, (_, index) => index + 3);
const heroExtensions: Record<number, string> = {
  1: "jpeg",
  2: "png",
  3: "png",
  4: "png",
  5: "jpeg",
};

function LockIcon() {
  return (
    <svg className="journey-lock-icon" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="3.25" y="7" width="9.5" height="7" rx="1.2" />
      <path d="M5.25 7V4.8a2.75 2.75 0 0 1 5.5 0V7" />
      <circle cx="8" cy="10.5" r=".7" />
    </svg>
  );
}

function JourneySprig({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`journey-sprig journey-sprig-${side}`}
      viewBox="0 0 110 180"
      aria-hidden="true"
    >
      <path d="M-6 180C27 139 60 82 108 4" />
      <path d="m14 154-13-29 27 19m-15-18 4-31 17 25m-3 9 28-18-21 29m-5-17 5-33 17 24m2 8 29-18-21 29m-5-18 8-32 15 24m4 7 25-16-18 28m-7-18 8-31 13 24" />
      <circle cx="25" cy="129" r="2.2" />
      <circle cx="57" cy="102" r="2" />
      <circle cx="83" cy="70" r="2.2" />
    </svg>
  );
}

export default function JournalIndexPage() {
  return (
    <main className="journal-index-page">
      <JournalHeader />
      <section className="journey section-paper journal-directory" id="journal-entries">
        <JourneySprig side="left" />
        <JourneySprig side="right" />
        <div className="ornament ornament-dark" aria-hidden="true">
          <span />✦<span />
        </div>
        <h1>The December Journey</h1>
        <p className="journey-intro">
          Join me for 25 days of reflections, Scripture, and original songs — one day at a time.
        </p>
        <div className="journey-feature-grid" aria-label="Available December reflections">
          {featuredDays.map((entry) => (
            <Link
              className="journey-feature-card"
              href={`/journal/day/${entry.day}`}
              aria-label={`Read December ${entry.day}: ${entry.title}`}
              key={entry.day}
            >
              <Image
                src={sitePath(`/images/journal/days/${entry.day}/hero.${heroExtensions[entry.day]}`)}
                alt=""
                fill
                sizes="(max-width: 560px) 44vw, (max-width: 850px) 30vw, (max-width: 1400px) 20vw, 260px"
              />
              <span className="journey-card-shade" />
              <span className="journey-feature-date">DECEMBER {entry.day}</span>
              <span className="journey-feature-title">{entry.title}</span>
              <span className="journey-read-link">
                Read Reflection <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="journey-locked-grid" aria-label="Upcoming December reflections">
          {lockedDays.map((day) => (
            <Link className="journey-locked-card" href={`/journal/day/${day}`} aria-label={`Open December ${day} release page`} key={day}>
              <span className="journey-locked-date">DECEMBER {day}</span>
              <span className="journey-locked-copy">
                <LockIcon />
                <em>Coming Dec {day}</em>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
