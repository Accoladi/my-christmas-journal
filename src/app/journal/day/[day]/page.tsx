import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { journalDays } from "@/data/journal";
import PublishedDayPage from "./PublishedDayPage";

export function generateStaticParams() {
  return journalDays.filter((entry) => entry.day > 1).map((entry) => ({ day: String(entry.day) }));
}

export async function generateMetadata({ params }: { params: Promise<{ day: string }> }): Promise<Metadata> {
  const { day } = await params;
  const entry = journalDays.find((item) => item.day === Number(day));
  if (!entry) return {};
  return {
    title: `December ${entry.day} — ${entry.title} | My Christmas Journal`,
    description: entry.published
      ? `Read Randall Bayne's December ${entry.day} reflection, Scripture, and original song, ${entry.song}.`
      : `December ${entry.day} of My Christmas Journal — ${entry.title}.`,
    openGraph: {
      title: `December ${entry.day} — ${entry.title}`,
      description: `My Christmas Journal, Day ${entry.day}.`,
      type: "article",
    },
  };
}

export default async function Page({ params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  const entry = journalDays.find((item) => item.day === Number(day));
  if (!entry || entry.day === 1) notFound();
  return <PublishedDayPage entry={entry} />;
}
