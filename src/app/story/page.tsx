import Image from "next/image";
import Link from "next/link";
import { sitePath } from "@/lib/site-path";
import "./story-page.css";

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
      <path d="M20 5.5c-2.7-.8-5.1-.1-8 1.7v12.3c2.9-1.8 5.3-2.5 8-1.7z" />
    </Icon>
  );
}

function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`story-ornament ${className}`} aria-hidden="true">
      <span />✦<span />
    </div>
  );
}

function PineSprig({ className = "" }: { className?: string }) {
  return (
    <span className={`story-cta-sprig ${className}`} aria-hidden="true">
      <Image src={sitePath("/images/story/christmas-sprig.png")} alt="" fill sizes="144px" />
    </span>
  );
}

function StoryPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`story-photo-frame ${className === "landscape" ? "story-photo-landscape" : ""}`}>
      <Image src={sitePath(src)} alt={alt} fill sizes="(max-width: 700px) 90vw, 38vw" />
    </div>
  );
}

export default function StoryPage() {
  return (
    <main className="story-page">
      <header className="site-header story-header">
        <Link className="brand" href="/" aria-label="My Christmas Journal home">
          <span className="brand-tree" aria-hidden="true"><TreeIcon /></span>
          <span>My Christmas Journal</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link className="active" href="/story">My Story</Link>
          <Link href="/preface">Preface</Link>
          <Link href="/#journey">The Journal</Link>
        </nav>
        <Link className="header-note" href="/#note"><MailIcon /><span>Send a Private Note</span></Link>
      </header>

      <section className="story-hero">
        <Image
          className="story-hero-image"
          src={sitePath("/images/preface-banner.png")}
          alt="A candlelit lantern among snowy evergreens at sunset"
          fill
          priority
          sizes="100vw"
        />
        <div className="story-hero-overlay" />
        <div className="story-hero-content">
          <h1>My Story</h1>
          <Ornament className="story-hero-ornament" />
          <p>The story behind the Christmas journal</p>
        </div>
      </section>

      <div className="story-content">
        <PineSprig className="story-top-sprig" />
        <section className="story-row story-row-first">
          <StoryPhoto
            src="/images/story/Warm Christmas Couple Portrait.png"
            alt="Randall and Donette together"
          />
          <div className="story-copy">
            <h2>Randall and Donette</h2>
            <p>My story really begins with Donette. We met in 2014 and quickly discovered a shared love for writing, for faith, and for the way God shows up in the everyday moments of life.</p>
            <p>Donette was a gifted writer. Her book, <em>Kudzu Faith</em>, shared her honest journey of faith, loss, and grace, and it continues to encourage people today. Christmas was one of her favorite times of year. We loved the music, the memories, and the way it brought family together.</p>
          </div>
        </section>

        <Ornament className="story-row-divider" />

        <section className="story-row story-row-reverse">
          <div className="story-copy">
            <h2>When Christmas Changed</h2>
            <p>In November 2022, Donette passed away after a brave and faith-filled battle with cancer. Losing her changed everything.</p>
            <p>The first Christmas without her was one of the hardest seasons of my life. The house was quieter, the traditions felt different, and the joy I always looked forward to seemed further away. I questioned a lot of things during that time, including whether I would ever feel the same about Christmas again.</p>
          </div>
          <StoryPhoto
            src="/images/story/ChatGPT Image Dec 1, 2026, 05_02_32 PM-1.png"
            alt="A snow-covered tree at sunset"
            className="landscape"
          />
        </section>

        <Ornament className="story-row-divider" />

        <section className="story-row story-row-first">
          <StoryPhoto
            src="/images/story/ChatGPT Image Dec 1, 2026, 05_02_33 PM-2.png"
            alt="A leather journal and coffee beside Christmas lights"
          />
          <div className="story-copy">
            <h2>The Beginning of the Journal</h2>
            <p>Somewhere in the middle of the grief, I felt a prompting to start writing again — not to have the answers, but to be honest about the questions, the struggles, and the hope that was still there.</p>
            <p>That’s how this Christmas journal began. Each day in December, I write a short reflection from my own journey and an original song that grew from it. Some days are about memories. Other days are about the challenges of life, faith, and the ways God is still at work, even when we can’t always see it.</p>
          </div>
        </section>

        <Ornament className="story-row-divider" />

        <section className="story-row story-row-reverse story-row-invitation">
          <div className="story-copy">
            <h2>A Personal Invitation</h2>
            <p>I’m not writing because I have it all figured out. I’m writing because I know what it’s like to walk through a Christmas season that feels different, heavier, or less joyful than it used to be. If that’s where you are, I hope you’ll join me for the next 25 days.</p>
            <p>As you read, listen, and reflect, I’d love to hear from you. If something touches your heart, brings back a memory, or makes you want to share a little of your own story, you can send me a private note. It’s simply a space for conversation between you and me.</p>
          </div>
          <StoryPhoto
            src="/images/story/ChatGPT Image Dec 1, 2026, 05_02_34 PM-3.png"
            alt="A warm lantern among snowy evergreen branches"
            className="landscape"
          />
        </section>

        <div className="story-cta">
          <PineSprig className="story-cta-sprig-left" />
          <Link className="button button-primary" href="/#journey">
            <em>Begin the 25-Day Journey</em> <span aria-hidden="true">→</span>
          </Link>
          <PineSprig className="story-cta-sprig-right" />
        </div>
      </div>
    </main>
  );
}
