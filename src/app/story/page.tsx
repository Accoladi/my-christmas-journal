import Image from "next/image";
import Link from "next/link";
import { sitePath } from "@/lib/site-path";
import PrivateNoteLink from "@/components/PrivateNoteLink";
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
        <PrivateNoteLink />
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
            <p>I remember my first Christmas with my wife, Donette, in 2014. She was a gifted writer and a woman of deep faith. In 2015, she shared a Christmas devotional on Facebook. The response encouraged her to begin writing about her faith almost every day.</p>
            <p>Most mornings, we talked about what she was writing. Sometimes we agreed. Sometimes her words sparked some pretty spirited debates around our house! In 2018, her first book, <em>Kudzu Faith</em>, was published. Christmas was always a special time for her writing, and two of her Christmas reflections were picked up by <em>Open Windows</em>.</p>
            <p>Eventually, she encouraged me to write something of my own on Christmas morning. And so began a tradition. Some years, I wrote a reflection and handed it over to Donette, who would work her editorial magic before we shared it on Facebook. She was a much better writer than I was, and she wasn’t shy about telling me when something needed work.</p>
          </div>
        </section>

        <Ornament className="story-row-divider" />

        <section className="story-row story-row-reverse">
          <div className="story-copy">
            <h2>When Christmas Changed</h2>
            <p>Then, in November 2022, Donette passed away during the week of our eighth wedding anniversary. There had been no long goodbye or gradual decline. Thirty minutes before her heart attack, she had been helping me move fifty-pound boxes, running down the hallway and laughing. On our drive home, we were still laughing together when she had the heart attack.</p>
            <p>She was taken to the hospital, brought back after being declared dead on arrival, and prepared for open-heart surgery. During the transfer to another hospital, she suffered another heart attack. After four days in a coma, she had a brain hemorrhage. There was no brain function, and I knew what Donette would want. After organ donation and goodbyes from friends, I had time alone with her. When life support was removed, she lived fourteen more minutes.</p>
            <p>That first Christmas without her, I found myself searching for something I had never before struggled to find: the joy of Christmas. My daughter Laura, my son-in-law Chris, and our one-year-old granddaughter Caroline helped me discover that joy and grief can somehow live in the same heart.</p>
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
            <p>I’ve continued writing my Christmas morning reflection every year since. But every Christmas has brought a different story.</p>
            <p>This year, I decided to write a Christmas journal entry for every day of December. Songwriting has become another way I express what’s in my heart, so I’m writing an original song to accompany each reflection. Some days, I may write about the Christmas I remember. Other days, about the Christmas I’m still trying to understand. And perhaps, somewhere along the way, we’ll discover something about the Christmas we need right now.</p>
          </div>
        </section>

        <Ornament className="story-row-divider" />

        <section className="story-row story-row-reverse story-row-invitation">
          <div className="story-copy">
            <h2>A Personal Invitation</h2>
            <p>Each day, a new reflection and its accompanying song will be revealed, inviting you to take this Christmas journey one day at a time. If you have the courage, join me on this journey.</p>
            <p>If something I write touches your heart, brings back a memory, or makes you want to share a little of your own story, there’s a place here to send me a personal note. Not a public Facebook comment. Not something for the world to read. Just a conversation between you and me.</p>
            <p>My prayer is that, wherever life finds you this Christmas, you’ll discover as much joy as your heart can hold. And when your heart is full, may that joy spill over into the lives of others.</p>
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
          <Link className="button button-primary" href="/private-note/">
            Send a Private Note
          </Link>
          <PineSprig className="story-cta-sprig-right" />
        </div>
      </div>
    </main>
  );
}
