"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import JournalHeader from "@/components/JournalHeader";
import { sitePath } from "@/lib/site-path";

const reflection = [
  "I don't want another Christmas, God.",
  "I don't want to hear the carols.",
  "I don't want to see another manger.",
  "And I certainly don't want to hear how wonderful and loving You are.",
  "Not this year.",
  "Because I've got something to say to You.",
  "And for once, I'm not going to dress it up in the kind of words people think they're supposed to use when talking to God.",
  "I'm angry with You. There. I said it. I'm angry. I'm disappointed. And if You want the truth, I feel betrayed.",
  "I trusted You. Do You remember that? I believed the things I read about You. I believed You heard my prayers. I believed You cared about what happened to me. I stood in church and sang about Your faithfulness. I told other people they could trust You. And I meant every word.",
  "So where were You when I needed You? No, really, God. Where were You? When everything I loved started slipping through my fingers, where were You? When I was lying awake at three in the morning, staring into the darkness, begging You to do something, where were You? When I had nothing left to give, when I couldn't even find the words to pray anymore, why didn't You come?",
  "You could have changed things. At least, that's what I believed. One word. One answered prayer. One small sign that I wasn't facing everything alone. Was that too much to ask? I wasn't asking You to give me the world. I was asking You not to let mine fall apart.",
  "And now here comes Christmas again. The lights. The music. The smiling faces. People singing about peace on earth while I'm trying to remember the last time I felt any peace at all. People telling me to rejoice because a Savior has been born.",
  "Well, God, I have a question. If You came to save people, why do I still feel so lost? If You came to bring hope, why have I spent so many nights without any? If You came because You loved the world, why do I feel as though I've been left out of that love?",
  "I know what the Bible says. I've read it. I've underlined the promises. I've held on to those words when there was nothing else left to hold. But somewhere between what I've read about You and what I've lived through, something has broken. And I don't know how to put it back together.",
  "Last Christmas, I celebrated Your coming. I sang about joy. I thanked You for another year. I believed the next one might be better. But You and I both know what happened this year. You know what I lost. You know what I prayed for. You know the things I've never told another living soul. And You know how desperately I needed You to show up. But all I heard was silence.",
  "So forgive me if I can't sing this year. Forgive me if I can't smile through another celebration. Forgive me if I can't pretend that everything is wonderful when I'm standing here wondering whether You even know I exist.",
  "Because there's something I need to ask You. And I don't want another sermon. I don't want another explanation about Your mysterious ways. I want to know where You were. I want to know whether You saw me. Whether You heard me. Whether any of those prayers mattered.",
  "And most of all, I want to know something I've become almost afraid to ask. God, have You forgotten me? Because I haven't forgotten You. I've tried. Believe me, I've tried. But even now, after everything, I still find myself talking to You. And perhaps that's what hurts the most.",
  "I still want to believe You're there. I just don't know why You won't answer. So here I am, God. No Christmas smile. No carefully chosen words. No pretending. Just me. And one question I need You to hear. God... Can You hear me from here?",
];

const davidReflection = [
  "Did you hear that? “How long wilt thou forget me, O LORD? Forever?”",
  "Those aren't the words of someone who never believed in God. They are the words of David. A shepherd. A musician. A king. A man the Bible describes as being after God's own heart. And yet here he is, asking God whether He has forgotten him.",
  "Not once. Not quietly. Four times in just two verses, David asks, “How long?” How long will You forget me? How long will You hide from me? How long must I carry this sorrow? How long must I endure what is happening to me?",
  "There is something almost startling about the honesty of those words. David doesn't begin with praise. He doesn't thank God for everything he has. He doesn't pretend to understand why he is suffering. He begins with a complaint. A painful one. And Scripture doesn't hide it from us. It preserves it.",
  "For thousands of years, people have opened their Bibles and found the desperate words of a man who wondered whether God had turned His face away. Perhaps you have wondered the same thing.",
  "Perhaps you were taught that people with strong faith never question God. That anger is disrespectful. That doubt is evidence of spiritual failure. That if you really trusted God, you would simply accept whatever happened and move on.",
  "But Psalm 13 presents a different picture. David brings his anguish directly to the God he fears has forgotten him. And perhaps the most remarkable thing about this psalm is that David is still talking to God.",
  "He doesn't know why God seems silent. He doesn't understand why his suffering continues. He cannot explain what is happening. But he still turns toward God with his questions.",
  "There is an important difference between saying God has abandoned us and admitting that we feel abandoned by Him. The feeling is real. The pain is real. The silence may feel unbearable. And no one should dismiss those experiences with a convenient religious answer.",
  "But our feelings, however powerful, do not always tell us everything that is true. David's words remind us that the struggle itself can become a prayer.",
  "And maybe that's where you are this Christmas. You don't have enough faith to sing. You don't have enough hope to celebrate. You don't have the strength to listen to another explanation of why everything happens for a reason. Maybe you're not even sure you believe in prayer anymore.",
  "But perhaps there is still something inside you that wants to speak. Even if what you have to say isn't pretty. Even if it's angry. Even if it's filled with doubt. Perhaps you could begin there.",
  "You don't have to resolve your disappointment today. You don't have to manufacture joy. And you certainly don't have to pretend that your wounds have healed.",
  "For today, perhaps it is enough to discover that someone in the Bible once felt forgotten, too. And that his words were not erased. They became Scripture. Your questions do not have to end your conversation with God. Perhaps they can become the beginning of another one.",
];

const moment = [
  "Before you listen to today's song, find a quiet place. Just a few minutes. No television. No TikTok. No distractions. No need to say anything that sounds religious. And consider one question.",
  "When did you first begin to believe that God had forgotten you? Was there a particular day? A prayer that went unanswered? A person you lost? A disappointment that changed the way you looked at everything? Or was it something that happened so slowly you hardly noticed?",
  "You don't have to explain it to anyone. You don't have to make sense of it today. But perhaps you can stop hiding it from yourself. And if you're willing, tell God exactly what you've been carrying. Not what you think He wants to hear. What you actually feel.",
  "If you cannot find the words, perhaps today's song can speak them for you.",
];

const lyrics = [
  ["[Verse 1]", "I don't want Christmas coming 'round this year,\nOr one more song of joy I'm forced to hear.\nI sang Your praises just a year ago,\nBut where You've been since then, I do not know.\n\nI prayed for help when everything went wrong,\nI begged for strength to somehow carry on.\nBut every time I called upon Your name,\nThe silence was the only thing that came."],
  ["[Verse 2]", "I watched the things I loved begin to fall,\nI cried to You but heard no voice at all.\nI thought that You would help me see it through,\nBut now I wonder what I meant to You.\n\nI've read Your love will never end,\nThat You're a Father and a faithful friend.\nBut friends don't leave you standing in the rain,\nOr watch you suffer through another day of pain."],
  ["[Chorus]", "God, can You hear me from here?\nCan You see another falling tear?\nI've called Your name into the night,\nAnd waited for some little sign of light.\n\nDo You remember me at all?\nOr have You ceased to hear my call?\nI used to know that You were near,\nBut God, can You hear me from here?"],
  ["[Verse 3]", "They're hanging Christmas lights across the town,\nWhile I'm just trying not to break down.\nThey sing of peace on earth, goodwill to men,\nBut I can't find the faith I had back then.\n\nI see the manger underneath the star,\nAnd wonder how You came to seem so far.\nIf You once came to save the lost like me,\nWhy does Your love feel like a memory?"],
  ["[Verse 4]", "I used to think that faith could conquer fear,\nThat every whispered prayer would reach Your ear.\nI thought if I just trusted You each day,\nYou'd never let my world be swept away.\n\nBut here I stand with nothing left to show,\nExcept the hurt that only You could know.\nAnd now the hardest thing for me to do\nIs tell myself I still believe in You."],
  ["[Chorus]", "God, can You hear me from here?\nCan You see another falling tear?\nI've called Your name into the night,\nAnd waited for some little sign of light.\n\nDo You remember me at all?\nOr have You ceased to hear my call?\nI used to know that You were near,\nBut God, can You hear me from here?"],
  ["[Bridge]", "I don't need another Christmas song,\nTo tell me everything I've done is wrong.\nI don't need someone telling me to pray,\nI've prayed a thousand times along the way.\n\nI need to know You're really there,\nThat You still hear my whispered prayer.\nI've called Your name through all these years,\nAnd heard no answer through my tears."],
  ["[Final Chorus]", "God, can You hear me from here?\nI'm running out of hope this year.\nI cannot see beyond tonight,\nI cannot find a single ray of light.\n\nI have no answers, only fears,\nAnd questions gathered through the years.\nI don't know if You're far or near,\nBut God, can You hear me from here?"],
  ["[Ending]", "Last Christmas, I believed in You,\nAnd trusted all Your words were true.\nBut after everything this year,\nI'm not so sure that You can hear.\n\nI don't know what to do or say,\nOr if I'll ever learn to pray.\nAnd though my faith has all but died,\nThere's still one question left inside.\n\nGod... Can You hear me from here?"],
];

// Add the published recording URL here when the original audio is available.
const songAudioSrc: string | null = null;

function Icon({ name }: { name: "music" | "book" | "download" | "close" }) {
  const paths = {
    music: <><path d="M9 18V5l10-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
    book: <><path d="M4 5.5c2.7-.8 5.1-.1 8 1.7v12.3c-2.9-1.8-5.3-2.5-8-1.7z" /><path d="M20 5.5c-2.7-.8-5.1-.1-8 1.7v12.3c2.9-1.8-5.3-2.5-8-1.7z" /></>,
    download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
  }[name];
  return <svg className="journal-icon" viewBox="0 0 24 24" aria-hidden="true">{paths}</svg>;
}

export default function DayOnePage() {
  const [lyricsOpen, setLyricsOpen] = useState(false);
  const lyricsTriggerRef = useRef<HTMLButtonElement>(null);
  const lyricsCloseRef = useRef<HTMLButtonElement>(null);
  const lyricsModalRef = useRef<HTMLElement>(null);
  useEffect(() => { document.body.classList.toggle("modal-open", lyricsOpen); return () => document.body.classList.remove("modal-open"); }, [lyricsOpen]);
  useEffect(() => {
    if (!lyricsOpen) { lyricsTriggerRef.current?.focus(); return; }
    lyricsCloseRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setLyricsOpen(false); return; }
      if (event.key !== "Tab" || !lyricsModalRef.current) return;
      const focusable = Array.from(lyricsModalRef.current.querySelectorAll<HTMLElement>("button, a, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lyricsOpen]);

  return <main className="journal-page">
    <JournalHeader />
    <section className="journal-hero"><Image src={sitePath("/images/journal/day-1/hero.jpeg")} alt="A man praying on a mountain at sunrise" fill priority sizes="100vw" /><div className="journal-hero-shade" /><div className="journal-hero-copy"><h1>My Christmas Journal</h1><div className="journal-hero-rule">✦</div><p>Every Christmas has a story.</p></div></section>
    <div className="day-ribbon"><Image src={sitePath("/images/journal/day-1/title-ribbon.png")} alt="December 1 — God, Are You Still There?" width={875} height={292} /></div>
    <div className="journal-layout">
      <article className="journal-article">
        <section className="journal-section scripture-section"><h3>The Scripture</h3><p className="scripture-ref">Psalm 13:1–2 · King James Version</p><blockquote>“How long wilt thou forget me, O LORD? Forever? How long wilt thou hide thy face from me?<br /><br />How long shall I take counsel in my soul, having sorrow in my heart daily? How long shall mine enemy be exalted over me?”</blockquote></section>
        <p>{reflection[0]}</p>
        {reflection.slice(1).map((text, i) => <p key={i}>{text}</p>)}
        <section className="journal-section"><h3>When Even David Felt Forgotten</h3>{davidReflection.map((text, i) => <p key={i}>{text}</p>)}</section>
        <section className="journal-section"><h3>A Moment Between You and God</h3>{moment.map((text, i) => <p key={i}>{text}</p>)}</section>
        <section className="resource-card song-card journal-song" aria-labelledby="song-invitation-title"><h3 id="song-invitation-title"><Icon name="music" /> Today&apos;s Song</h3><p className="song-invitation-title">Can You Hear Me from Here?</p><p className="song-invitation-copy">A song for the questions you may not know how to say aloud.</p><button ref={lyricsTriggerRef} className="song-open-button" type="button" onClick={() => setLyricsOpen(true)}><Icon name="music" /> Open song &amp; lyrics</button></section>
        <section className="journal-section before-go"><h3>Before You Go</h3><p>There is something I hope you&apos;ll remember today. You don&apos;t have to pretend with God. Not about your disappointment. Not about your anger. Not about your fear. Not even about your doubts. David didn&apos;t. And you don&apos;t have to, either.</p></section>
      </article>
    </div>
    <footer className="journal-footer"><Link className="day-nav previous" href="/"><span>←</span> Previous Day</Link><div className="day-progress"><Icon name="book" /><strong>Day 1 of 25</strong><div aria-label="Day 1 selected" className="progress-dots">{Array.from({ length: 25 }, (_, i) => <span className={i === 0 ? "selected" : ""} key={i} />)}</div></div><Link className="day-nav next" href="/journal/day/2">Next Day: December 2 <span>→</span></Link></footer>
    {lyricsOpen && <div className="lyrics-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setLyricsOpen(false); }}><section ref={lyricsModalRef} className="lyrics-modal" role="dialog" aria-modal="true" aria-labelledby="lyrics-title"><button ref={lyricsCloseRef} className="lyrics-close" onClick={() => setLyricsOpen(false)} aria-label="Close song and lyrics"><Icon name="close" /></button><p className="section-kicker">Today&apos;s Original Song</p><h2 id="lyrics-title">Can You Hear Me from Here?</h2><div className="song-modal-grid"><section className="song-playback" aria-label="Song recording"><h3>Listen</h3>{songAudioSrc ? <audio controls preload="metadata" src={songAudioSrc}>Your browser does not support audio playback.</audio> : <p className="song-recording-unavailable">The recording isn&apos;t available yet. You can read the complete lyrics here.</p>}</section><section className="song-lyrics" aria-label="Song lyrics"><h3>Lyrics</h3>{lyrics.map(([heading, text], i) => <section key={`${heading}-${i}`}><h4>{heading}</h4><p>{text}</p></section>)}</section></div></section></div>}
  </main>;
}
