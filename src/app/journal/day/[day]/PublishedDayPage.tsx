"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { JournalDay } from "@/data/journal";
import { dayReflections } from "@/data/reflections";
import JournalHeader from "@/components/JournalHeader";

function asset(day: number, kind: "hero" | "portrait" | "song-banner" | "title-ribbon") {
  if (day === 1) return `/images/journal/day-1/${kind === "hero" ? "hero.jpeg" : kind === "portrait" ? "portrait.png" : `${kind}.png`}`;
  const heroExt = [2, 3, 4, 8].includes(day) ? "png" : "jpeg";
  const portraitExt = day === 10 ? "jpeg" : "png";
  const ext = kind === "hero" ? heroExt : kind === "portrait" ? portraitExt : "png";
  return `/images/journal/days/${day}/${kind}.${ext}`;
}

function futureTitleAsset(day: number) {
  return `/images/journal/future/day-${day}-title.png`;
}

function Icon({ name }: { name: "music" | "book" | "close" }) {
  const paths = {
    music: <><path d="M9 18V5l10-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
    book: <><path d="M4 5.5c2.7-.8 5.1-.1 8 1.7v12.3c-2.9-1.8-5.3-2.5-8-1.7z" /><path d="M20 5.5c-2.7-.8-5.1-.1-8 1.7v12.3c2.9-1.8-5.3-2.5-8-1.7z" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
  }[name];
  return <svg className="journal-icon" viewBox="0 0 24 24" aria-hidden="true">{paths}</svg>;
}

export default function PublishedDayPage({ entry }: { entry: JournalDay }) {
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
  const next = entry.day < 25 ? entry.day + 1 : null;
  const reflection = dayReflections[entry.day] ?? [];
  const heroSrc = entry.published ? asset(entry.day, "hero") : asset(1, "hero");
  const isSectionHeading = (text: string) => /^(The Scripture|Before You Go|A Moment Between You and (God|Jesus)|When |The Day |Why |But What |Where Is |And Here |Today[’']s Prayer)/.test(text) && text.length < 80;
  const song = entry.song ? <section className="resource-card song-card journal-song"><h3><Icon name="music" /> Today&apos;s Song</h3><div className="song-art"><Image src={asset(entry.day, "song-banner")} alt={entry.song} fill sizes="(max-width: 700px) 90vw, 520px" /></div><p className="audio-unavailable">The recording is not available yet.</p><button ref={lyricsTriggerRef} className="lyrics-primary" type="button" onClick={() => setLyricsOpen(true)}><Icon name="book" /> View Lyrics</button></section> : null;
  return <main className="journal-page">
    <JournalHeader />
    <section className="journal-hero"><Image src={heroSrc} alt="Christmas journal artwork" fill priority sizes="100vw" /><div className="journal-hero-shade" /><div className="journal-hero-copy"><h1>My Christmas Journal</h1><div className="journal-hero-rule">✦</div><p>Every Christmas has a story.</p></div></section>
    <div className="day-ribbon">{entry.published ? <Image src={asset(entry.day, "title-ribbon")} alt={`December ${entry.day} — ${entry.title}`} width={875} height={292} /> : <Image src={futureTitleAsset(entry.day)} alt={`December ${entry.day} — ${entry.title}`} width={2170} height={725} />}</div>
    <section className="journal-title"><h2>{entry.title}</h2><p>{entry.scripture}</p><div className="journal-ornament"><span />✦<span /></div></section>
    <div className="journal-layout">
      <article className="journal-article">{entry.published ? reflection.map((text, index) => isSectionHeading(text) ? <section className="journal-section" key={`${text}-${index}`}>{text === "Before You Go" && song}<h3>{text}</h3></section> : <p className={index === 0 ? "drop-cap" : ""} key={`${text}-${index}`}>{text.replace(/�([^�]+)�/g, "“$1”").replaceAll("�", "’")}</p>) : <><p>This journal entry is being prepared for publication.</p></>}{entry.published && !reflection.includes("Before You Go") && song}</article>
    </div>
    <footer className="journal-footer"><Link className="day-nav previous" href={`/journal/day/${entry.day - 1}`}><span>←</span> Previous Day</Link><div className="day-progress"><Icon name="book" /><strong>Day {entry.day} of 25</strong><div aria-label={`Day ${entry.day} selected`} className="progress-dots">{Array.from({ length: 25 }, (_, i) => <span className={i === entry.day - 1 ? "selected" : ""} key={i} />)}</div></div>{next ? <Link className="day-nav next" href={`/journal/day/${next}`}>Next Day: December {next} <span>→</span></Link> : <span className="day-nav next">The End <span>✦</span></span>}</footer>
    {lyricsOpen && <div className="lyrics-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLyricsOpen(false); }}><section ref={lyricsModalRef} className="lyrics-modal" role="dialog" aria-modal="true" aria-labelledby="lyrics-title"><button ref={lyricsCloseRef} className="lyrics-close" onClick={() => setLyricsOpen(false)} aria-label="Close lyrics"><Icon name="close" /></button><p className="section-kicker">Today&apos;s Original Song</p><h2 id="lyrics-title">{entry.song}</h2>{entry.lyrics.slice(1).map((text, index) => text.startsWith("[") ? <h3 key={`${text}-${index}`}>{text}</h3> : <p key={`${text}-${index}`}>{text.replace(/�([^�]+)�/g, "“$1”").replaceAll("�", "’")}</p>)}</section></div>}
  </main>;
}
