import type { Metadata } from "next";
import JournalHeader from "@/components/JournalHeader";
import JournalDayGrid from "./JournalDayGrid";

export const metadata: Metadata = {
  title: "The Journal | My Christmas Journal",
  description: "Explore all 25 days of Randall Bayne's Christmas journal.",
};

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
        <JournalDayGrid />
      </section>
    </main>
  );
}
