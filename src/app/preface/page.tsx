import Image from "next/image";
import Link from "next/link";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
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
      <path d="M20 5.5c-2.7-.8-5.1-.1-8 1.7v12.3c-2.9-1.8-5.3-2.5-8-1.7z" />
    </Icon>
  );
}

function Ornament() {
  return (
    <div className="story-ornament" aria-hidden="true">
      <span />✦<span />
    </div>
  );
}

export default function PrefacePage() {
  return (
    <main className="preface-page">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="My Christmas Journal home">
          <span className="brand-tree" aria-hidden="true">
            <TreeIcon />
          </span>
          <span>My Christmas Journal</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/story">My Story</Link>
          <Link className="active" href="/preface">
            Preface
          </Link>
          <Link href="/#journey">The Journal</Link>
        </nav>
        <Link className="header-note" href="/#note">
          <MailIcon />
          <span>Send a Private Note</span>
        </Link>
      </header>

      <section className="preface-hero">
        <Image
          src="/images/home/hero/Cozy Christmas Journal by the Fire.png"
          alt="Christmas lights, books, and a lantern"
          fill
          priority
          sizes="100vw"
        />
        <div className="preface-hero-overlay" />
        <div className="preface-hero-content">
          <h1>Preface</h1>
          <Ornament />
          <p>What If You Don’t Want Another Christmas?</p>
        </div>
      </section>

      <div className="preface-content">
        <section className="preface-opening">
          <div className="preface-copy">
            <p className="opening-line">
              <span className="drop-cap">T</span>his journal is for anyone who has ever
              wondered, <em>“What if I don’t want another Christmas?”</em>
            </p>
            <p>
              Maybe you’re tired. Maybe you’re grieving. Maybe this season just feels
              heavier than it used to. Or maybe, deep down, you still want to believe
              there’s something more here — you’re just not sure where to find it.
            </p>
            <p>
              I understand. Life can leave us with questions, setbacks, and seasons that
              make it hard to feel the joy of Christmas. But I also believe that
              Christmas still has the power to surprise us — to bring hope, healing, and
              a fresh perspective, even when we’re not looking for it.
            </p>
          </div>
          <div className="preface-pines" aria-hidden="true">
            ♠︎
          </div>
        </section>

        <section className="preface-callout">
          <span className="callout-branch" aria-hidden="true">
            ╲╲
          </span>
          <p>
            My Christmas Journal is a 25-day journey of reflection,
            <br /> faith, and encouragement — one day at a time.
          </p>
        </section>

        <section className="daily-section">
          <div className="daily-copy">
            <h2>Each day, you’ll find:</h2>
            <div className="daily-item">
              <span className="daily-icon">
                <BookIcon />
              </span>
              <div>
                <h3>A Reflection</h3>
                <p>A short, honest thought for the season.</p>
              </div>
            </div>
            <div className="daily-item">
              <span className="daily-icon cross">✚</span>
              <div>
                <h3>A Scripture</h3>
                <p>A reminder of God’s promises.</p>
              </div>
            </div>
            <div className="daily-item">
              <span className="daily-icon music">♫</span>
              <div>
                <h3>An Original Song</h3>
                <p>A new song written to match the day’s message.</p>
              </div>
            </div>
          </div>
          <div className="preface-polaroid">
            <Image
              src="/images/home/hero/Cozy Christmas Journal by the Fire.png"
              alt="A journal, mug, and Christmas lights"
              fill
              sizes="370px"
            />
          </div>
        </section>

        <section className="preface-closing">
          <p>
            You don’t have to be in a perfect place to begin. You just have to be
            willing to take the next step — one day, one reflection, and one song at a
            time.
          </p>
          <p>
            My prayer is that, by the end of these 25 days, you’ll see Christmas a
            little differently — with renewed hope, a lighter heart, and a deeper sense
            of what this season is really about.
          </p>
        </section>

        <section className="preface-ready">
          <Ornament />
          <h2>Ready to Begin?</h2>
          <Link className="button button-primary" href="/#journey">
            <BookIcon /> Start the 25-Day Journey <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
