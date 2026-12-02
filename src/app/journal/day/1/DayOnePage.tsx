"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import JournalHeader from "@/components/JournalHeader";
import { dayReflections } from "@/data/reflections";
import { reflectionHeadings } from "@/data/reflection-headings";
import { primaryScriptures } from "@/data/primary-scriptures";
import { restoreJournalPunctuation } from "@/lib/journal-text";
import { sitePath } from "@/lib/site-path";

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
  const reflection = dayReflections[1] ?? [];
  const headings = new Set(reflectionHeadings[1] ?? []);
  const scripture = primaryScriptures[1];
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
    {scripture && <section className="journal-section scripture-section primary-scripture" aria-labelledby="primary-scripture-title"><h2 id="primary-scripture-title">The Scripture</h2><p className="scripture-ref">{scripture.reference}</p>{scripture.passage?.map((text, i) => <p className="scripture-verse" key={i}>{text}</p>)}</section>}
    <div className="journal-layout">
      <article className="journal-article">
        {reflection.map((text, i) => headings.has(text) ? <h2 className="journal-subheading" key={i}>{restoreJournalPunctuation(text)}</h2> : <p key={i}>{restoreJournalPunctuation(text)}</p>)}
        <section className="resource-card song-card journal-song" aria-labelledby="song-invitation-title"><h3 id="song-invitation-title"><Icon name="music" /> Today&apos;s Song</h3><p className="song-invitation-title">Can You Hear Me from Here?</p><p className="song-invitation-copy">A song for the questions you may not know how to say aloud.</p><button ref={lyricsTriggerRef} className="song-open-button" type="button" onClick={() => setLyricsOpen(true)}><Icon name="music" /> Open song &amp; lyrics</button></section>
      </article>
    </div>
    <footer className="journal-footer"><Link className="day-nav previous" href="/journal"><span>←</span> Journal</Link><div className="day-progress"><Icon name="book" /><strong>Day 1 of 25</strong><div aria-label="Day 1 selected" className="progress-dots">{Array.from({ length: 25 }, (_, i) => <span className={i === 0 ? "selected" : ""} key={i} />)}</div></div><Link className="day-nav next" href="/journal/day/2">Next Day: December 2 <span>→</span></Link></footer>
    {lyricsOpen && <div className="lyrics-backdrop song-dialog-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setLyricsOpen(false); }}><section ref={lyricsModalRef} className="lyrics-modal song-dialog" role="dialog" aria-modal="true" aria-labelledby="lyrics-title"><button ref={lyricsCloseRef} className="lyrics-close song-dialog-close" onClick={() => setLyricsOpen(false)} aria-label="Close song and lyrics"><Icon name="close" /></button><section className="song-dialog-art" aria-label="Can You Hear Me from Here? album artwork"><Image src={sitePath("/images/journal/days/1/song_cover.png")} alt="Can You Hear Me from Here? — Randall Bayne, autumn mountain artwork" fill sizes="(max-width: 700px) 92vw, 42vw" priority /><div className="song-dialog-playback">{songAudioSrc ? <audio controls preload="metadata" src={songAudioSrc}>Your browser does not support audio playback.</audio> : <p className="song-recording-unavailable">The recording is not available yet.</p>}</div></section><section className="song-dialog-lyrics" aria-label="Complete song lyrics"><h2 id="lyrics-title">Can You Hear Me from Here?</h2>{lyrics.map(([heading, text], i) => <section key={`${heading}-${i}`}><h3>{heading}</h3><p>{text}</p></section>)}</section></section></div>}
  </main>;
}
