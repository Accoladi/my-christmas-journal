import Image from "next/image";
import { journalDays } from "@/data/journal";
import { sitePath } from "@/lib/site-path";

const featuredDays = journalDays.slice(0, 5);
const lockedDays = Array.from({ length: 20 }, (_, index) => index + 6);
const heroExtensions: Record<number, string> = {
  1: "jpeg",
  2: "png",
  3: "png",
  4: "png",
  5: "jpeg",
};

function Icon({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg className="tree-icon" viewBox="0 0 32 42" aria-hidden="true">
      <path d="M16 1 7 14h5L4 25h7L2 37h11v4h6v-4h11l-9-12h7L20 14h5z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <Icon>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Icon>
  );
}

function BookIcon() {
  return (
    <Icon>
      <path d="M4 5.5c2.7-.8 5.1-.1 8 1.7v12.3c-2.9-1.8-5.3-2.5-8-1.7z" />
      <path d="M20 5.5c-2.7-.8-5.1-.1-8 1.7v12.3c2.9-1.8 5.3-2.5-8-1.7z" />
    </Icon>
  );
}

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

function PlayIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 5 4-5 4z" />
    </Icon>
  );
}

function CalendarIcon() {
  return (
    <Icon>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </Icon>
  );
}

function MusicIcon() {
  return (
    <Icon>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="16" cy="16" r="3" />
    </Icon>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="My Christmas Journal home">
          <span className="brand-tree" aria-hidden="true">
            <TreeIcon />
          </span>
          <span>My Christmas Journal</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="active" href="#top">
            Home
          </a>
          <a href={sitePath("/story")}>My Story</a>
          <a href={sitePath("/preface")}>Preface</a>
          <a href={sitePath("/journal")}>The Journal</a>
        </nav>
        {/* Temporarily hidden at the author's request.
        <a className="header-note" href="#note">
          <MailIcon /> <span>Send a Private Note</span>
        </a>
        */}
      </header>

      <section className="hero" id="top">
        <Image
          className="hero-image"
          src={sitePath("/images/home/hero/Cozy Christmas Journal by the Fire.png")}
          alt="A Christmas journal beside a warm fire"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>
            Every Christmas
            <br />
            Has a Story.
          </h1>
          <div className="ornament" aria-hidden="true">
            <span />✦<span />
          </div>
          <p>
            A 25-day journey of reflection, faith, questions,
            <br className="desktop-break" /> memories, and original songs for the
            Christmas season.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#journey">
              <BookIcon /> Begin the Journey
            </a>
          </div>
        </div>
      </section>

      <section className="invitation section-paper" id="story">
        <Image
          className="invitation-sketch-bg"
          src={sitePath("/images/home/my-story/bg.png")}
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="invitation-inner">
          <div className="portrait-wrap">
            <Image
              src={sitePath("/images/home/my-story/face.png?v=2026-11-27")}
              alt="Randall Bayne"
              fill
              sizes="280px"
            />
          </div>
          <div className="invitation-copy">
            <p className="section-kicker">A personal invitation</p>
            <h2>Welcome to My Christmas Journal</h2>
            <p>
              I’m Randall Bayne. For the past several years, I’ve written a Christmas
              morning reflection. This year, I’m taking a different journey — a journal
              entry for every day of December, each paired with an original song.
            </p>
            <a className="text-link" href={sitePath("/story")}>
              Read My Story <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="feature-band" aria-label="Journal highlights">
        <div className="feature-item">
          <BookIcon />
          <div>
            <strong>25 Daily Reflections</strong>
            <span>
              A new story for each day
              <br />
              of December
            </span>
          </div>
        </div>
        <div className="feature-item">
          <MusicIcon />
          <div>
            <strong>25 Original Songs</strong>
            <span>
              A companion song for
              <br />
              every reflection
            </span>
          </div>
        </div>
        <div className="feature-item">
          <CalendarIcon />
          <div>
            <strong>A Journey of Hope</strong>
            <span>
              From real questions
              <br />
              to renewed faith
            </span>
          </div>
        </div>
        <div className="feature-item">
          <MailIcon />
          <div>
            <strong>A Private Conversation</strong>
            <span>
              Share your thoughts
              <br />
              and story with me
            </span>
          </div>
        </div>
      </section>

      <section className="journey section-paper" id="journey">
        <div className="journey-background-art journey-background-top" aria-hidden="true">
          <Image
            src={sitePath("/images/home/journey/top-bg.png")}
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="journey-background-art journey-background-bottom" aria-hidden="true">
          <Image
            src={sitePath("/images/home/journey/bottom-bg.png")}
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <JourneySprig side="left" />
        <JourneySprig side="right" />
        <div className="ornament ornament-dark" aria-hidden="true">
          <span />✦<span />
        </div>
        <h2>The December Journey</h2>
        <p className="journey-intro">
          Join me for 25 days of reflections, Scripture, and original songs — one day at a time.
        </p>
        <div className="journey-feature-grid">
          {featuredDays.map((entry) => (
            <a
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
            </a>
          ))}
        </div>
        <div className="journey-locked-grid" aria-label="Upcoming December reflections">
          {lockedDays.map((day) => (
            <div className="journey-locked-card" key={day}>
              <span className="journey-locked-date">DECEMBER {day}</span>
              <span className="journey-locked-copy">
                <LockIcon />
                <em>Coming Dec {day}</em>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Temporarily hidden at the author's request.
      <section className="note-callout" id="note">
        <div className="note-icon">
          <MailIcon />
        </div>
        <div className="note-copy">
          <h2>Have a Thought to Share?</h2>
          <p>
            I’d love to hear from you. Send me a private note — a simple message, a
            memory, a question, or a piece of your story.
          </p>
        </div>
        <a className="button button-primary" href="#note">
          <MailIcon /> Send a Private Note
        </a>
      </section>
      */}
    </main>
  );
}
