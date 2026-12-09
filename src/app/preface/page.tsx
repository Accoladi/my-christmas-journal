import Image from "next/image";
import Link from "next/link";
import "./preface-page.css";
import { sitePath } from "@/lib/site-path";
import PrivateNoteLink from "@/components/PrivateNoteLink";

function TreeIcon() {
  return (
    <svg className="tree-icon" viewBox="0 0 32 42" aria-hidden="true">
      <path d="M16 1 7 14h5L4 25h7L2 37h11v4h6v-4h11l-9-12h7L20 14h5z" />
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
        <PrivateNoteLink />
      </header>

      <section className="preface-hero">
        <Image src={sitePath("/images/preface-banner.png")} alt="A candlelit lantern among snowy evergreens at sunset" fill priority sizes="100vw" />
        <div className="preface-hero-overlay" />
        <div className="preface-hero-content">
          <div className="preface-hero-kicker"><span />Preface<span /></div>
          <h1>What If You Don’t Want<br className="desktop-break" /> Another Christmas?</h1>
          <p>A Personal Invitation to 25 Days of Reflections and Original Songs*</p>
          <Divider />
        </div>
      </section>

      <article className="preface-letter">
        <Image className="preface-winter-art" src={sitePath("/images/preface-winter.png")} alt="A snowy fence beside a warmly lit cottage" fill sizes="(max-width: 760px) 100vw, 36vw" />
        <div className="preface-letter-copy">
          <p>What if I told you that you don’t have to be happy this Christmas? You don’t have to pretend everything is wonderful. You don’t have to smile when someone wishes you a Merry Christmas. And you certainly don’t have to pretend that everything between you and God is just fine. Maybe there’s an empty chair at your Christmas table. Maybe you’ve had a year you’d rather forget. Maybe you’ve prayed until you ran out of words, and heaven has remained painfully silent. Maybe you believed God would do something by now. Heal someone. Save a marriage. Bring a child home. Answer a prayer. But He didn’t. And somewhere between the Christmases you remember and the Christmas you’re facing, something changed. Perhaps you’ve even wondered whether God cares anymore. Or whether He exists at all.</p>
          <p>And here’s something I’ve been thinking about. Wasn’t that the kind of world into which Jesus was born? The Jewish people were living under the shadow of Roman power. Families struggled under the weight of taxes. The wealthy and powerful seemed to control everything. Ordinary people worried about tomorrow. They were God’s covenant people. They knew the ancient promises. They remembered the stories of deliverance. But generations had passed, and so many were still waiting. I wonder how often someone looked toward heaven and asked: God, where are You? We’re Your people. We know Your promises. So why are we still suffering? Why haven’t You done something? And how much longer must we wait?</p>
          <p>Two thousand years later, have our questions really changed? We still worry about money. We still watch people we love suffer. We still bury people we aren’t ready to lose. We still wonder why some prayers go unanswered. And sometimes we still ask: God, where are You?</p>

          <Divider />

          <p>But here’s what I find so extraordinary about Christmas. God didn’t wait for the world to become peaceful before sending Jesus. He didn’t wait for poverty to disappear. He didn’t wait for the grieving to stop grieving. He didn’t wait for humanity to get its act together. He came into the middle of it.</p>
          <p>And perhaps that’s where our Christmas journey should begin. Not with the manger. Not with the shepherds. Not even with the angels. But with the hurting people who were waiting for something they weren’t sure would ever come. People who weren’t nearly as different from us as we might imagine.</p>
          <p>Beginning December 1, I’d like to invite you to spend 25 days exploring some of the questions we seldom dare to ask aloud. Questions about grief, disappointment, loneliness, regret, unanswered prayers, faith, and the possibility of hope.</p>
          <p>Each day, I’ll share a personal reflection and an original song. Not another collection of cheerful Christmas messages telling you how wonderful everything ought to be. Not 25 days of religious answers offered before we’ve finished asking the questions. But an honest journey through some of the most difficult experiences of being human.</p>
          <p>And I want you to know that everyone is welcome. Perhaps you’re a Christian whose faith has been shaken. Perhaps you once believed in Jesus but walked away years ago. Maybe you’re Jewish, Hindu, or belong to another faith tradition. Or perhaps you’ve never believed in God at all. I’m writing from my own faith in Jesus Christ. That’s who I am, and I won’t pretend otherwise. But I’m not asking you to believe what I believe before you begin reading. You don’t have to share my faith to share this journey. You may disagree with my conclusions. You may find meaning in these reflections through your own beliefs. You may simply hear a song that expresses something you’ve never quite been able to put into words. And perhaps that’s enough for us to begin.</p>
          <p>I won’t promise these 25 days will make your troubles disappear. Your empty chair may still be empty on Christmas morning. Your prayers may still be unanswered. Your circumstances may not change. But perhaps you’ll discover a little understanding, a little comfort, or a reason to consider hope again.</p>
          <p>Because I’ve come to believe something about that first Christmas. God didn’t come because everything was right with the world. He came because it wasn’t. And that brings me to the conviction behind this entire journey. Jesus saved then. Jesus saves now. And Jesus still saves. That’s what I believe. And that’s the hope I want to share.</p>
          <p>So come as you are. Bring your questions. Bring your disappointments. Bring your doubts. Bring your faith, whatever that faith may be. Or bring no faith at all. Just come. I’ll meet you here December 1. And if you don’t want another Christmas this year, perhaps this journey was written especially for you.</p>
          <div className="preface-signoff">
            <p>With love, faith, and hope,</p>
            <span className="signature">Randall Bayne</span>
            <span className="signature-underline" />
          </div>
          <div className="preface-journey-wrap">
            <Sprig className="sprig-left" />
            <Link className="preface-journey-button" href="/journal"><em>Begin the 25-Day Journey</em><span aria-hidden="true">⟶</span></Link>
            <Link className="preface-journey-button" href="/private-note/">Send a Private Note</Link>
            <Sprig className="sprig-right" />
          </div>
        </div>
        <div className="preface-snow-footer" aria-hidden="true" />
      </article>
    </main>
  );
}
