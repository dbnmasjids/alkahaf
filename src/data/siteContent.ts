/**
 * Site content is edited from the admin page (`/admin/`), which writes the JSON files in `src/content/`.
 * This module turns those entries into the shapes the components use, deriving ids, initials,
 * progress and file sizes so the admin only fills in what a person has to decide.
 */
import articleEntries from "@/content/articles.json";
import audioEntries from "@/content/audio.json";
import ebookEntries from "@/content/ebooks.json";
import noticeEntries from "@/content/notices.json";
import speakerEntries from "@/content/speakers.json";
import welfareEntries from "@/content/welfare.json";
import fileSizes from "virtual:library-file-sizes";

type SpeakerColor = "slate" | "stone" | "neutral" | "gray" | "zinc";
type NoticeType = "upcoming" | "info" | "urgent" | "announcement" | "reminder";

/** Optional fields the admin clears are saved as empty strings. */
type Blank = "" | null;

interface ArticleEntry {
  title: string;
  author?: string;
  excerpt?: string;
  readMinutes?: number | Blank;
  category?: string;
  publishDate?: string;
  pdfFile: string;
}

interface EbookEntry {
  title: string;
  author?: string;
  description?: string;
  pages?: number | Blank;
  category?: string;
  pdfFile: string;
}

interface SpeakerEntry {
  name: string;
  specialty?: string;
  color?: SpeakerColor | Blank;
}

interface AudioEntry {
  title: string;
  speaker: string;
  duration?: string;
  topic?: string;
  description?: string;
  audioFileUrl?: string;
}

interface NoticeEntry {
  title: string;
  description?: string;
  poster_url: string;
  event_date?: string;
  source?: string;
  notice_type?: NoticeType | Blank;
  is_active?: boolean;
}

/** Amounts are US dollars ($), never kwacha. */
interface WelfareEntry {
  title: string;
  description?: string;
  location?: string;
  raised?: number | Blank;
  target?: number | Blank;
  supporters?: number | Blank;
}

export interface Article {
  id: number;
  title: string;
  author: string;
  excerpt: string;
  readTime?: string;
  category: string;
  publishDate?: string;
  pdfFile: string;
}

export interface Publication {
  id: number;
  title: string;
  author: string;
  description: string;
  pages?: number;
  size?: string;
  category: string;
  pdfFile: string;
}

export interface Speaker {
  id: number;
  name: string;
  specialty: string;
  initials: string;
  color: SpeakerColor;
}

export interface AudioTrack {
  id: number;
  title: string;
  speaker: string;
  speakerId: number;
  duration: string;
  topic: string;
  description: string;
  audioFileUrl?: string;
}

export interface Notice {
  id: number;
  title: string;
  description?: string;
  poster_url: string;
  event_date?: string;
  source?: string;
  notice_type: NoticeType;
  is_active: boolean;
}

interface WelfareProject {
  id: number;
  title: string;
  description: string;
  location: string;
  raised: number;
  target: number;
  supporters: number;
  progress: number;
}

const SPEAKER_COLORS: SpeakerColor[] = ["slate", "stone", "neutral", "gray", "zinc"];
const DEFAULT_AUTHOR = "Al Kahaf Publications";

const filled = <T,>(value: T | Blank | undefined): T | undefined => (value === "" || value == null ? undefined : value);

const formatFileSize = (bytes: number | undefined) => {
  if (!bytes) return undefined;
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("")
    .slice(0, 3);

export const articles: Article[] = (articleEntries as ArticleEntry[]).map((entry, index) => {
  const minutes = filled(entry.readMinutes);
  return {
    id: index + 1,
    title: entry.title,
    author: filled(entry.author) ?? DEFAULT_AUTHOR,
    excerpt: entry.excerpt ?? "",
    readTime: minutes ? `${minutes} min read` : undefined,
    category: entry.category ?? "",
    publishDate: filled(entry.publishDate),
    pdfFile: entry.pdfFile,
  };
});

export const publications: Publication[] = (ebookEntries as EbookEntry[]).map((entry, index) => ({
  id: index + 1,
  title: entry.title,
  author: filled(entry.author) ?? DEFAULT_AUTHOR,
  description: entry.description ?? "",
  pages: filled(entry.pages),
  size: formatFileSize(fileSizes[entry.pdfFile]),
  category: entry.category ?? "",
  pdfFile: entry.pdfFile,
}));

export const speakers: Speaker[] = (speakerEntries as SpeakerEntry[]).map((entry, index) => {
  const color = filled(entry.color);
  return {
    id: index + 1,
    name: entry.name,
    specialty: entry.specialty ?? "",
    initials: initialsOf(entry.name),
    color: color && SPEAKER_COLORS.includes(color) ? color : SPEAKER_COLORS[index % SPEAKER_COLORS.length],
  };
});

const speakerIdByName = new Map(speakers.map((speaker) => [speaker.name, speaker.id]));

export const audioTracks: AudioTrack[] = (audioEntries as AudioEntry[]).map((entry, index) => ({
  id: index + 1,
  title: entry.title,
  speaker: entry.speaker,
  speakerId: speakerIdByName.get(entry.speaker) ?? 0,
  duration: entry.duration ?? "",
  topic: entry.topic ?? "",
  description: entry.description ?? "",
  audioFileUrl: filled(entry.audioFileUrl),
}));

/** Shown in the order they are arranged on the admin page. */
export const notices: Notice[] = (noticeEntries as NoticeEntry[]).map((entry, index) => ({
  id: index + 1,
  title: entry.title,
  description: filled(entry.description),
  poster_url: entry.poster_url,
  event_date: filled(entry.event_date),
  source: filled(entry.source),
  notice_type: filled(entry.notice_type) ?? "announcement",
  is_active: entry.is_active !== false,
}));

export const welfareProjects: WelfareProject[] = (welfareEntries as WelfareEntry[]).map((entry, index) => {
  const raised = filled(entry.raised) ?? 0;
  const target = filled(entry.target) ?? 0;
  return {
    id: index + 1,
    title: entry.title,
    description: entry.description ?? "",
    location: entry.location ?? "",
    raised,
    target,
    supporters: filled(entry.supporters) ?? 0,
    progress: target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0,
  };
});

export const siteStats = {
  articles: articles.length,
  ebooks: publications.length,
  audioTracks: audioTracks.length,
  speakers: speakers.length,
  activeProjects: welfareProjects.length,
  totalRaised: welfareProjects.reduce((sum, project) => sum + project.raised, 0),
};

// Not tracked in code; update from site analytics.
const totalVisits = 1000;

export const impactStats = [
  { key: "articles", label: "Articles", value: articles.length, suffix: "" },
  { key: "ebooks", label: "E-books", value: publications.length, suffix: "" },
  { key: "audios", label: "Audio lectures", value: audioTracks.length, suffix: "" },
  { key: "visits", label: "Visits", value: totalVisits, suffix: "+" },
] as const;
