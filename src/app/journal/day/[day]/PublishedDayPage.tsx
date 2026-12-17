"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { journalDays, type JournalDay } from "@/data/journal";
import { dayReflections } from "@/data/reflections";
import { reflectionHeadings } from "@/data/reflection-headings";
import { primaryScriptures } from "@/data/primary-scriptures";
import { dayReflections11To15, reflectionHeadings11To15, primaryScriptures11To15 } from "@/data/journal-content-11-15";
import { dayReflection16, reflectionHeadings16, primaryScripture16 } from "@/data/journal-content-16";
import { dayReflection17, reflectionGapIndices17, reflectionHeadings17, primaryScripture17 } from "@/data/journal-content-17";
import { dayReflection18, reflectionGapIndices18, reflectionHeadings18, primaryScripture18 } from "@/data/journal-content-18";
import { dayReflection19, reflectionGapIndices19, reflectionHeadings19, primaryScripture19 } from "@/data/journal-content-19";
import { dayReflection20, reflectionGapIndices20, reflectionHeadings20, primaryScripture20 } from "@/data/journal-content-20";
import { restoreJournalPunctuation } from "@/lib/journal-text";
import JournalHeader from "@/components/JournalHeader";
import { sitePath } from "@/lib/site-path";

function audioAsset(filename: string) {
  return sitePath(`/images/journal/days/songs/${encodeURIComponent(filename)}`);
}

const laterContent: Record<number, { reflection: string[]; gaps: number[]; headings: string[]; scripture: { reference: string; passage: string[] } }> = {
  17: { reflection: dayReflection17, gaps: reflectionGapIndices17, headings: reflectionHeadings17, scripture: primaryScripture17 },
  18: { reflection: dayReflection18, gaps: reflectionGapIndices18, headings: reflectionHeadings18, scripture: primaryScripture18 },
  19: { reflection: dayReflection19, gaps: reflectionGapIndices19, headings: reflectionHeadings19, scripture: primaryScripture19 },
  20: { reflection: dayReflection20, gaps: reflectionGapIndices20, headings: reflectionHeadings20, scripture: primaryScripture20 },
};

function asset(day: number, kind: "hero" | "portrait" | "song-banner" | "title-ribbon") {
  if (day >= 11 && day <= 20) {
    const entry = journalDays.find((item) => item.day === day);
    const filename = kind === "song-banner" ? entry?.songBanner : entry?.[kind === "title-ribbon" ? "titleRibbon" : kind];
    if (filename) return sitePath(filename.startsWith("/") ? filename : `/images/journal/days/${day}/${filename}`);
  }
  if (day === 1) return sitePath(`/images/journal/day-1/${kind === "hero" ? "hero.jpeg" : kind === "portrait" ? "portrait.png" : `${kind}.png`}`);
  if (day === 2 && kind === "portrait") return sitePath("/images/journal/days/2/song-cover.png");
  if (day === 3 && kind === "portrait") return sitePath("/images/journal/days/3/song_cover.png");
  if (day === 4 && kind === "portrait") return sitePath("/images/journal/days/4/song_cover.png");
  if (day === 5 && kind === "portrait") return sitePath("/images/journal/days/5/song_cover.png");
  if (day === 7 && kind === "portrait") return sitePath("/images/journal/days/7/hero.jpeg");
  if (day === 9 && kind === "portrait") return sitePath("/images/journal/days/9/song-cover.png");
  if (day === 10 && kind === "portrait") return sitePath("/images/journal/days/10/song-cover.png");
  const heroExt = [2, 3, 4, 8].includes(day) ? "png" : "jpeg";
  const portraitExt = day === 10 ? "jpeg" : "png";
  const ext = kind === "hero" ? heroExt : kind === "portrait" ? portraitExt : "png";
  return sitePath(`/images/journal/days/${day}/${kind}.${ext}`);
}

function futureTitleAsset(day: number) {
  return sitePath(`/images/journal/future/day-${day}-title.png`);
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
  const modalWasOpenRef = useRef(false);
  useEffect(() => { document.body.classList.toggle("modal-open", lyricsOpen); return () => document.body.classList.remove("modal-open"); }, [lyricsOpen]);
  useEffect(() => {
    if (!lyricsOpen) {
      if (modalWasOpenRef.current) lyricsTriggerRef.current?.focus();
      modalWasOpenRef.current = false;
      return;
    }
    modalWasOpenRef.current = true;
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
  const later = laterContent[entry.day];
  const reflection = dayReflections[entry.day] ?? dayReflections11To15[entry.day] ?? (entry.day === 16 ? dayReflection16 : later?.reflection ?? []);
  const reflectionGaps = new Set(later?.gaps ?? []);
  const heroSrc = entry.published ? asset(entry.day, "hero") : asset(1, "hero");
  const headings = new Set(reflectionHeadings[entry.day] ?? reflectionHeadings11To15[entry.day] ?? (entry.day === 16 ? reflectionHeadings16 : later?.headings ?? []));
  const scripture = primaryScriptures[entry.day] ?? primaryScriptures11To15[entry.day] ?? (entry.day === 16 ? primaryScripture16 : later?.scripture);
  const containSongCover = entry.day === 3 || entry.day === 4 || entry.day === 5 || entry.day === 9 || entry.day === 10 || (entry.day >= 11 && entry.day <= 20);
  const song = entry.song ? <section className="resource-card song-card journal-song" aria-label={`Song: ${entry.song}`}><p className="song-invitation-title">{entry.song}</p>{entry.day > 5 && <p className="song-invitation-copy">Listen to today&apos;s original song and follow along with the lyrics.</p>}<button ref={lyricsTriggerRef} className="song-open-button" type="button" onClick={() => setLyricsOpen(true)}><Icon name="music" /> Listen to the song</button></section> : null;
  const prayerStart = reflection.findIndex((text) => /^(?:Today(?:'|’|�)s|A Christmas) Prayer$/.test(text));
  const prayerEnd = prayerStart >= 0
    ? reflection.findIndex((text, index) => index > prayerStart && (text === "Amen." || text === "Amen"))
    : -1;
  const reflectionContent = reflection.map((text, index) => {
    if (prayerStart >= 0 && index >= prayerStart && (prayerEnd < 0 || index <= prayerEnd)) {
      const isPrayerEnd = index === prayerEnd;
      return index === prayerStart
        ? <h2 className="journal-subheading" key={`${text}-${index}`}>{restoreJournalPunctuation(text)}</h2>
        : <p className={`journal-prayer-line${isPrayerEnd ? " journal-prayer-end" : ""}`} key={`${text}-${index}`}>{restoreJournalPunctuation(text)}</p>;
    }
    return <Fragment key={`${text}-${index}`}>{text === "Before You Go" && song}{headings.has(text) ? <h2 className="journal-subheading">{restoreJournalPunctuation(text)}</h2> : <p className={reflectionGaps.has(index) ? "journal-section-break" : undefined}>{restoreJournalPunctuation(text)}</p>}</Fragment>;
  });
  return <main className="journal-page">
    <JournalHeader />
    <section className={`journal-hero${entry.day === 16 ? " journal-hero--day16" : ""}`}><Image src={heroSrc} alt="Christmas journal artwork" fill loading="eager" sizes="100vw" /><div className="journal-hero-shade" /></section>
    <div className={`day-ribbon${entry.day === 15 || entry.day === 16 ? " day-ribbon--trimmed" : ""}`}>{entry.published ? <Image src={asset(entry.day, "title-ribbon")} alt={`December ${entry.day} — ${entry.title}`} width={875} height={292} /> : <Image src={futureTitleAsset(entry.day)} alt={`December ${entry.day} — ${entry.title}`} width={2170} height={725} />}</div>
    {entry.published && scripture && <section className="journal-section scripture-section primary-scripture" aria-labelledby="primary-scripture-title"><h2 id="primary-scripture-title">The Scripture</h2><p className="scripture-ref">{scripture.reference}</p>{scripture.passage?.map((text, index) => <p className="scripture-verse" key={index}>{text.replace(/�([^�]+)�/g, "“$1”").replaceAll("�", "’")}</p>)}</section>}
    <div className="journal-layout">
      <article className={`journal-article${entry.day === 10 ? " day-ten-article" : entry.day === 13 ? " day-thirteen-article" : entry.day === 14 ? " day-fourteen-article" : entry.day === 15 ? " day-fifteen-article" : entry.day === 16 ? " day-sixteen-article" : ""}`}>{entry.published ? <>{reflectionContent}{!reflection.includes("Before You Go") && song}</> : <p>This journal entry is being prepared for publication.</p>}</article>
    </div>
    <footer className="journal-footer"><Link className="day-nav previous" href={`/journal/day/${entry.day - 1}`}><span>←</span> Previous Day</Link><div className="day-progress"><Icon name="book" /><strong>Day {entry.day} of 25</strong><div aria-label={`Day ${entry.day} selected`} className="progress-dots">{Array.from({ length: 25 }, (_, i) => <span className={i === entry.day - 1 ? "selected" : ""} key={i} />)}</div></div>{next ? <Link className="day-nav next" href={`/journal/day/${next}`}>Next Day: December {next} <span>→</span></Link> : <span className="day-nav next">The End <span>✦</span></span>}</footer>
    {lyricsOpen && <div className="lyrics-backdrop song-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLyricsOpen(false); }}><section ref={lyricsModalRef} className="lyrics-modal song-dialog" role="dialog" aria-modal="true" aria-labelledby="lyrics-title"><button ref={lyricsCloseRef} className="lyrics-close song-dialog-close" onClick={() => setLyricsOpen(false)} aria-label="Close song and lyrics"><Icon name="close" /></button><section className={`song-dialog-art${containSongCover ? " song-dialog-art-contained" : ""}${entry.day >= 15 && entry.day <= 20 ? ` song-dialog-art--day${entry.day}` : ""}`} aria-label={`${entry.song} album artwork`} style={containSongCover ? { background: "#170e0b" } : undefined}>{entry.portrait || entry.day < 17 ? <Image src={asset(entry.day, "portrait")} alt={`${entry.song} — journal artwork`} fill sizes="(max-width: 700px) 92vw, 42vw" priority style={containSongCover ? { objectFit: "contain", zIndex: 1 } : undefined} /> : <p className="song-dialog-art-placeholder">{entry.song}</p>}<div className="song-dialog-playback" style={containSongCover ? { zIndex: 2 } : undefined}>{entry.songAudio ? <audio controls preload="metadata" src={audioAsset(entry.songAudio)} aria-label={`Play ${entry.song}`}>Your browser does not support audio playback.</audio> : <p className="song-recording-unavailable">The recording is not available yet.</p>}</div></section><section className="song-dialog-lyrics" aria-label="Complete song lyrics"><h2 id="lyrics-title">{entry.song}</h2>{entry.lyrics.slice(1).map((text, index) => text.startsWith("[") ? <h3 key={`${text}-${index}`}>{text.replace(/[\[\]]/g, "")}</h3> : <p key={`${text}-${index}`}>{text.replace(/�([^�]+)�/g, "“$1”").replaceAll("�", "’").replace(/([,.;:!?])(?=[A-Z“])/g, "$1 ")}</p>)}</section></section></div>}
  </main>;
}
