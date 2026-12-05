"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { journalDays } from "@/data/journal";
import { isJournalEntryAvailable } from "@/lib/journal-release";
import { sitePath } from "@/lib/site-path";

const heroExtensions: Record<number, string> = {
  1: "jpeg",
  2: "png",
  3: "png",
  4: "png",
  5: "jpeg",
  6: "jpeg",
  7: "jpeg",
  8: "png",
  9: "jpeg",
  10: "jpeg",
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

export default function JournalDayGrid() {
  const [availableDayNumbers, setAvailableDayNumbers] = useState<Set<number>>(() => new Set([1]));

  useEffect(() => {
    const refreshAvailability = () => {
      const now = new Date();
      setAvailableDayNumbers(new Set(
        journalDays
          .filter((entry) => entry.day === 1 || isJournalEntryAvailable(entry, now))
          .map((entry) => entry.day),
      ));
    };

    refreshAvailability();
    const timer = window.setInterval(refreshAvailability, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const featuredDays = journalDays.filter((entry) => availableDayNumbers.has(entry.day));
  const lockedDays = journalDays.filter((entry) => entry.day > 1 && !availableDayNumbers.has(entry.day));

  return (
    <>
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
        {lockedDays.map((entry) => (
          <Link
            className="journey-locked-card"
            href={`/journal/day/${entry.day}`}
            aria-label={`Open December ${entry.day} release page`}
            key={entry.day}
          >
            <span className="journey-locked-date">DECEMBER {entry.day}</span>
            <span className="journey-locked-copy">
              <LockIcon />
              <em>Coming Dec {entry.day}</em>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
