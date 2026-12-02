import Image from "next/image";
import Link from "next/link";
import "./preface-page.css";
import { sitePath } from "@/lib/site-path";

function TreeIcon() {
  return (
    <svg className="tree-icon" viewBox="0 0 32 42" aria-hidden="true">
      <path d="M16 1 7 14h5L4 25h7L2 37h11v4h6v-4h11l-9-12h7L20 14h5z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function Divider() {
  return <div className="preface-divider" aria-hidden="true"><span />✦<span /></div>;
}

function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`preface-sprig ${className}`} viewBox="0 0 150 70" aria-hidden="true">
      <path d="M4 56Q65 34 145 13M27 49 12 30m27 14L24 20m28 10L43 8m15 19L55 4m15 17L72 2m5 17 13-15m-1 13 21-11m-2 14 25-9m-89 33L29 62m27-13L43 67m30-21-5 23m24-29 5 21m15-28 15 16" />
      <circle cx="26" cy="26" r="4" /><circle cx="33" cy="30" r="4" /><circle cx="39" cy="26" r="4" />
    </svg>
  );
}

export default function PrefacePage() {
  return (
    <main className="preface-page">
      <header className="site-header preface-header">
        <Link className="brand" href="/" aria-label="My Christmas Journal home">
          <span className="brand-tree" aria-hidden="true"><TreeIcon /></span>
          <span>My Christmas Journal</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link><Link href="/story">My Story</Link>
          <Link className="active" href="/preface">Preface</Link><Link href="/journal">The Journal</Link>
        </nav>
        <Link className="header-note" href="/#note"><MailIcon /><span>Send a Private Note</span></Link>
      </header>

      <section className="preface-hero">
        <Image src={sitePath("/images/preface-banner.png")} alt="A candlelit lantern among snowy evergreens at sunset" fill priority sizes="100vw" />
        <div className="preface-hero-overlay" />
        <div className="preface-hero-content">
          <div className="preface-hero-kicker"><span />Preface<span /></div>
          <h1>What If You Don’t Want<br className="desktop-break" /> Another Christmas?</h1>
          <Divider />
        </div>
      </section>

      <article className="preface-letter">
        <Image className="preface-winter-art" src={sitePath("/images/preface-winter.png")} alt="A snowy fence beside a warmly lit cottage" fill sizes="(max-width: 760px) 100vw, 36vw" />
        <div className="preface-letter-copy">
          <p className="preface-first"><span className="drop-cap">E</span>very Christmas has a story.</p>
          <p>We remember the Christmases of our childhood, our first Christmas as a married couple, the first Christmas in a home of our own, and the wonder of experiencing Christmas through the eyes of our children.</p>
          <p>Then come the Christmases when those children have grown and left home, when traditions begin to change, and eventually, if we’re blessed, the wonderful experience of seeing Christmas through the eyes of grandchildren.</p>
          <p>And then there are the Christmases we never imagined having to face.</p>

          <Divider />

          <p>This journal is for those seasons — for the times when Christmas doesn’t feel easy, when joy feels distant, when questions are louder than answers, and when life simply doesn’t look the way we once hoped it would.</p>
          <p>It’s also for the moments when, in the middle of all that, we still catch a glimpse of grace, a flicker of hope, or a reminder that God is still at work, even when we can’t see it.</p>
          <p>I’m going to write a Christmas journal entry for every day of December — a reflection from my own journey, honestly and openly. Some days may be about the Christmases I remember. Other days, about the Christmas I’m still trying to understand. And perhaps, somewhere along the way, we’ll discover something about the Christmas we need right now.</p>
          <p>Each day, a new reflection and an original song will be revealed, inviting you to take this journey one day at a time.</p>
          <p>If you have the courage, join me.</p>
          <p>And if something I write touches your heart, brings back a memory, or makes you want to share a little of your own story, there’s a place here to send me a personal note.</p>
          <p>Not a public comment. Not something for the world to read. Just a conversation between you and me.</p>
          <p>My prayer is that, wherever life finds you this Christmas, you’ll discover as much joy as your heart can hold. And when your heart is full, may that joy spill over into the lives of others.</p>
          <p className="preface-merry">Merry Christmas.</p>
          <div className="preface-signoff">
            <p>With love, faith, and hope,</p>
            <span className="signature">Randall Bayne</span>
            <span className="signature-underline" />
          </div>
          <div className="preface-journey-wrap">
            <Sprig className="sprig-left" />
            <Link className="preface-journey-button" href="/journal"><em>Begin the 25-Day Journey</em><span aria-hidden="true">⟶</span></Link>
            <Sprig className="sprig-right" />
          </div>
        </div>
        <div className="preface-snow-footer" aria-hidden="true" />
      </article>
    </main>
  );
}
