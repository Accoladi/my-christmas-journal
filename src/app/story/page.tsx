import Image from "next/image";
import Link from "next/link";
import { sitePath } from "@/lib/site-path";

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

export default function StoryPage() {
  return (
    <main className="story-page">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="My Christmas Journal home">
          <span className="brand-tree" aria-hidden="true">
            <TreeIcon />
          </span>
          <span>My Christmas Journal</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link className="active" href="/story">
            My Story
          </Link>
          <Link href="/preface">Preface</Link>
          <Link href="/#journey">The Journal</Link>
        </nav>
        <Link className="header-note" href="/#note">
          <MailIcon />
          <span>Send a Private Note</span>
        </Link>
      </header>

      <section className="story-hero">
        <Image
          src={sitePath("/images/home/hero/Cozy Christmas Journal by the Fire.png")}
          alt="A warm Christmas scene with books and lantern light"
          fill
          priority
          sizes="100vw"
        />
        <div className="story-hero-overlay" />
        <div className="story-hero-content">
          <h1>My Story</h1>
          <Ornament />
          <p>The story behind My Christmas Journal</p>
        </div>
      </section>

      <div className="story-content">
        <section className="story-row story-row-first">
          <div className="story-photo portrait-story-photo">
            <Image
              src={sitePath("/images/home/my-story/face.png?v=2026-11-27")}
              alt="Randall Bayne"
              fill
              sizes="260px"
            />
          </div>
          <div className="story-copy">
            <h2>
              A Christmas Journey of Faith,
              <br />
              Love, and Loss
            </h2>
            <Ornament />
            <p>I remember my first Christmas with my wife, Donette, in 2014.</p>
            <p>
              She was a gifted writer and a woman of deep faith. In 2015, she shared a
              Christmas devotional on Facebook, and the response encouraged her to begin
              writing about her faith almost every day.
            </p>
            <p>
              Most mornings, we talked about what she was writing. Sometimes we agreed.
              Sometimes her words sparked some pretty spirited debates around our house!
            </p>
            <p>
              In 2018, her first book, <em>Kudzu Faith</em>, was published. Christmas
              was always a special time for her writing. Two of her Christmas
              reflections were even picked up by <em>Open Windows</em>.
            </p>
          </div>
          <div className="polaroid story-polaroid first-polaroid">
            <Image
              src={sitePath("/images/home/hero/Cozy Christmas Journal by the Fire.png")}
              alt="Randall's Christmas memories"
              fill
              sizes="290px"
            />
            <span>Randall &amp; Donette ♡</span>
          </div>
        </section>

        <section className="story-row story-row-second">
          <div className="story-photo landscape-photo">
            <Image
              src={sitePath("/images/home/journey/ChatGPT Image Nov 19, 2026, 08_50_22 PM-5.png")}
              alt="A lantern glowing in a snowy landscape"
              fill
              sizes="330px"
            />
          </div>
          <div className="story-copy">
            <h2>When Christmas Changed</h2>
            <Ornament />
            <p>Then, in November 2022, Donette passed away.</p>
            <p>
              That first Christmas without her, I found myself searching for something I
              had never before struggled to find.
            </p>
            <h3>The joy of Christmas.</h3>
            <p>
              Thankfully, my daughter Laura, my son-in-law Chris, and our one-year-old
              granddaughter Caroline helped me discover that joy and grief can somehow
              live in the same heart.
            </p>
          </div>
          <div className="story-snow-trees" aria-hidden="true">
            ♠︎
          </div>
        </section>

        <section className="story-row story-row-third">
          <div className="story-copy">
            <h2>The Beginning of My Christmas Journal</h2>
            <Ornament />
            <p>
              I’ve continued writing my Christmas morning reflection every year since.
              But every Christmas has brought a different story.
            </p>
            <p>And this year, I decided to do something I’ve never done before.</p>
            <p>
              I’m going to write a Christmas journal entry for every day of December.
              And because songwriting has become another way I express what’s in my
              heart, I’m writing an original song to accompany each reflection.
            </p>
            <p>
              I can almost promise you that none of these writings will ever find their
              way into <em>Open Windows</em>. They’re probably not polished enough.
            </p>
            <p>
              They come from a heart that still has questions. From moments of
              confusion, doubt, gratitude, laughter, grief, and unexpected joy.
            </p>
          </div>
          <div className="polaroid story-polaroid second-polaroid">
            <Image
              src={sitePath("/images/home/journey/ChatGPT Image Nov 19, 2026, 08_50_18 PM-2.png")}
              alt="A warm Christmas memory"
              fill
              sizes="330px"
            />
            <span>Caroline ♡</span>
          </div>
        </section>

        <section className="story-invite">
          <div className="invite-branch invite-branch-left" aria-hidden="true">
            ╲╲╲
          </div>
          <div className="invite-branch invite-branch-right" aria-hidden="true">
            ╱╱╱
          </div>
          <h2>I Invite You to Join Me</h2>
          <Ornament />
          <p>
            <em>
              Some days, I may write about the Christmas I remember. Other days, about
              the Christmas I’m still trying to understand. And perhaps, somewhere along
              the way, we’ll discover something about the Christmas we need right now.
            </em>
          </p>
          <p>
            Each day, a new reflection and its accompanying song will be revealed,
            inviting you to take this Christmas journey one day at a time.
          </p>
          <Link className="button button-primary" href="/#journey">
            <BookIcon /> Begin the Journey to December 1{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
