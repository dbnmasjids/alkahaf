export interface Article {
  id: number;
  title: string;
  author: string;
  excerpt: string;
  readTime: string;
  category: string;
  publishDate: string;
  pdfFile: string;
}

export interface Publication {
  id: number;
  title: string;
  author: string;
  description: string;
  pages: number;
  format: string;
  size: string;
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
  notice_type: "upcoming" | "info" | "urgent" | "announcement" | "reminder";
  priority: number;
  is_active: boolean;
}

export interface WelfareProject {
  id: number;
  title: string;
  description: string;
  location: string;
  raised: number;
  target: number;
  supporters: number;
  progress: number;
  imageUrl?: string;
}

export type SpeakerColor = "slate" | "stone" | "neutral" | "gray" | "zinc";

export const articles: Article[] = [
  {
    id: 1,
    title: "Tahajjud: An Obsession with Night Prayer",
    author: "Al Kahaf Publications",
    excerpt:
      "A detailed exploration of the blessed night prayer and its spiritual significance in Islamic practice.",
    readTime: "12 min read",
    category: "Spirituality",
    publishDate: "2024-01-15",
    pdfFile: "/library/articles/Tahajjud An Obession.pdf",
  },
  {
    id: 2,
    title: "The Considerate Creditor",
    author: "Al Kahaf Publications",
    excerpt:
      "Understanding Islamic principles of lending, borrowing, and financial dealings in Islam.",
    readTime: "8 min read",
    category: "Finance",
    publishDate: "2024-01-10",
    pdfFile: "/library/articles/The Considerate Creditor Kahf.pdf",
  },
  {
    id: 3,
    title: "The Porn - Masturbation Trap",
    author: "Al Kahaf Publications",
    excerpt:
      "Islamic guidance on overcoming destructive habits and protecting personal purity.",
    readTime: "9 min read",
    category: "Purification",
    publishDate: "2024-01-08",
    pdfFile: "/library/articles/The porn - masturbation trap al kahaf.pdf",
  },
  {
    id: 4,
    title: "Things to be Avoided During Ramadhan",
    author: "Al Kahaf Publications",
    excerpt:
      "Essential guidance for maintaining the sanctity and spiritual benefits of the holy month.",
    readTime: "6 min read",
    category: "Ramadan",
    publishDate: "2024-01-05",
    pdfFile: "/library/articles/Things to be avoided during Ramadhan.pdf",
  },
  {
    id: 5,
    title: "Virtues of Reciting Hasbiyallah Daily",
    author: "Al Kahaf Publications",
    excerpt:
      "The spiritual benefits and rewards of this powerful dhikr in daily Islamic practice.",
    readTime: "4 min read",
    category: "Dhikr",
    publishDate: "2024-01-01",
    pdfFile: "/library/articles/Virtues of Reciting Hasbiyallah Daily Poster.pdf",
  },
];

export const publications: Publication[] = [
  {
    id: 1,
    title: "Chastity and Modesty",
    author: "Al Kahaf Publications",
    description:
      "A comprehensive guide to Islamic principles of modesty and chastity in modern times.",
    pages: 85,
    format: "PDF",
    size: "2.1 MB",
    category: "Islamic Ethics",
    pdfFile: "/library/ebooks/Chastity and Modesty.pdf",
  },
  {
    id: 2,
    title: "Huqooq ul Quran",
    author: "Al Kahaf Publications",
    description:
      "Understanding the rights of the Quran upon every Muslim believer.",
    pages: 120,
    format: "PDF",
    size: "3.2 MB",
    category: "Quran Studies",
    pdfFile: "/library/ebooks/Huqooq ul Quran.pdf",
  },
  {
    id: 3,
    title: "Irshadus Sawwam",
    author: "Al Kahaf Publications",
    description:
      "Guidance for those who fast, including practical rulings and spiritual wisdom.",
    pages: 95,
    format: "PDF",
    size: "2.8 MB",
    category: "Fiqh",
    pdfFile: "/library/ebooks/Irshadus Sawwam.pdf",
  },
  {
    id: 4,
    title: "Mustafa Gets Very Angry",
    author: "Al Kahaf Publications",
    description:
      "A character-building story with lessons on managing anger through Islamic values.",
    pages: 48,
    format: "PDF",
    size: "1.6 MB",
    category: "Character Building",
    pdfFile: "/library/ebooks/Mustafa gets very Angry.pdf",
  },
  {
    id: 5,
    title: "Shukr A",
    author: "Al Kahaf Publications",
    description:
      "Part A of a practical reflection on gratitude and recognizing Allah's favors.",
    pages: 76,
    format: "PDF",
    size: "1.8 MB",
    category: "Gratitude",
    pdfFile: "/library/ebooks/ShukrA.pdf",
  },
  {
    id: 6,
    title: "Shukr B",
    author: "Al Kahaf Publications",
    description:
      "Part B of a practical reflection on gratitude and righteous living.",
    pages: 82,
    format: "PDF",
    size: "1.9 MB",
    category: "Gratitude",
    pdfFile: "/library/ebooks/ShukrB.pdf",
  },
  {
    id: 7,
    title: "The Importance of Pious Company",
    author: "Al Kahaf Publications",
    description:
      "A reminder of how righteous companionship shapes character and faith.",
    pages: 78,
    format: "PDF",
    size: "1.9 MB",
    category: "Spirituality",
    pdfFile: "/library/ebooks/The Importance of Pious Company .pdf",
  },
  {
    id: 8,
    title: "Women of Paradise",
    author: "Al Kahaf Publications",
    description:
      "Stories and lessons from the righteous women mentioned in Islamic sources.",
    pages: 140,
    format: "PDF",
    size: "4.1 MB",
    category: "Biography",
    pdfFile: "/library/ebooks/Women of Paradise.pdf",
  },
  {
    id: 9,
    title: "Women of Wonder in Islamic History",
    author: "Al Kahaf Publications",
    description:
      "Remarkable achievements and contributions of women throughout Islamic history.",
    pages: 180,
    format: "PDF",
    size: "5.2 MB",
    category: "History",
    pdfFile: "/library/ebooks/Women of Wonder in Islamic History.pdf",
  },
];

export const speakers: Speaker[] = [
  { id: 1, name: "Moulana Imraan Kajee", specialty: "Hadith & Fiqh", initials: "MIK", color: "slate" },
  { id: 2, name: "Moulana Moosa Kajee", specialty: "Tafsir & Spirituality", initials: "MMK", color: "stone" },
  { id: 3, name: "Moulana Bilal Valli", specialty: "Youth Guidance", initials: "MBV", color: "neutral" },
  { id: 4, name: "Moulana Ahmed Mohamedy", specialty: "Islamic Ethics", initials: "MAM", color: "gray" },
  { id: 5, name: "Moulana Abdurrahman Lambat", specialty: "Quran Studies", initials: "MAL", color: "zinc" },
  { id: 6, name: "Qari Ismail Desai", specialty: "Quran Recitation", initials: "QID", color: "slate" },
  { id: 7, name: "Mufti Yaqub Vally", specialty: "Islamic Finance", initials: "MYV", color: "stone" },
  { id: 8, name: "Mufti Ebrahim Salejee", specialty: "Hadith & Sunnah", initials: "MES", color: "neutral" },
  { id: 9, name: "Moulana Ridwaan Kajee", specialty: "Family & Tarbiyah", initials: "MRK", color: "gray" },
];

export const audioTracks: AudioTrack[] = [
  {
    id: 7,
    title: "The Muslimah & Family Nurturing",
    speaker: "Moulana Ridwaan Kajee",
    speakerId: 9,
    duration: "49:50",
    topic: "Family",
    description:
      "The role of the Muslimah in nurturing the family and raising the next generation upon Deen.",
    audioFileUrl: "/library/audios/the-muslimah-and-family-nurturing-ridwaan-kajee.mp3",
  },
  {
    id: 1,
    title: "The Importance of Sunnah in Daily Life",
    speaker: "Moulana Imraan Kajee",
    speakerId: 1,
    duration: "28:15",
    topic: "Hadith",
    description:
      "Understanding the role of prophetic traditions in modern Muslim life.",
  },
  {
    id: 2,
    title: "Tafsir of Surah Al-Mulk",
    speaker: "Moulana Moosa Kajee",
    speakerId: 2,
    duration: "42:30",
    topic: "Tafsir",
    description:
      "A reflective exploration of Surah Al-Mulk and its lessons for daily living.",
  },
  {
    id: 3,
    title: "Youth and Islamic Identity",
    speaker: "Moulana Bilal Valli",
    speakerId: 3,
    duration: "35:20",
    topic: "Youth Guidance",
    description:
      "Navigating modern challenges while maintaining Islamic values.",
  },
  {
    id: 4,
    title: "Ethics in Business and Trade",
    speaker: "Moulana Ahmed Mohamedy",
    speakerId: 4,
    duration: "31:45",
    topic: "Islamic Ethics",
    description:
      "Principles of honest trade and business in Islamic teachings.",
  },
  {
    id: 5,
    title: "Beautiful Recitation of Surah Ar-Rahman",
    speaker: "Qari Ismail Desai",
    speakerId: 6,
    duration: "15:30",
    topic: "Quran Recitation",
    description:
      "A soulful recitation of Surah Ar-Rahman for reflection and remembrance.",
  },
  {
    id: 6,
    title: "Islamic Finance and Modern Banking",
    speaker: "Mufti Yaqub Vally",
    speakerId: 7,
    duration: "38:25",
    topic: "Islamic Finance",
    description:
      "Understanding halal and haram in contemporary financial systems.",
  },
];

export const notices: Notice[] = [
  {
    id: 1,
    title: "The Status of Luqmaan (‘Alayhis Salaam)",
    description: "Asked how he attained such lofty piety, knowledge and wisdom, Hadhrat Luqmaan (‘alayhis salaam) answered with nine simple principles.",
    poster_url: "/library/posters/status-of-luqmaan.jpg",
    source: "Adapted from Subulus Salaam by Mujlisul Ulama",
    notice_type: "reminder",
    priority: 10,
    is_active: true,
  },
  {
    id: 2,
    title: "The Blessings of Sadaqah",
    description: "In the time of Nabi Saalih (‘alaihis salaam), a single loaf of bread given in charity saved a man from harm. A reminder to give something every day.",
    poster_url: "/library/posters/blessings-of-sadaqah.jpg",
    source: "Adapted from Path to Paradise, Vol. 2",
    notice_type: "reminder",
    priority: 9,
    is_active: true,
  },
  {
    id: 3,
    title: "Your Mother's Right",
    description: "Never can you fulfil it. Even a lifetime of service cannot repay a single night a mother spent caring for her child.",
    poster_url: "/library/posters/your-mothers-right.jpg",
    source: "Adapted from Subulus Salaam by Mujlisul Ulama",
    notice_type: "reminder",
    priority: 8,
    is_active: true,
  },
  {
    id: 4,
    title: "The Sadaqah of Pious Children",
    description: "For their deceased parents. The duas and charity of children reach their parents in the grave as gifts of noor.",
    poster_url: "/library/posters/sadaqah-of-pious-children.jpg",
    source: "Adapted from Subulus Salaam by Mujlisul Ulama",
    notice_type: "reminder",
    priority: 7,
    is_active: true,
  },
];

export const welfareProjects: WelfareProject[] = [
  {
    id: 1,
    title: "Ramadhaan - Iftaari Feeding Project",
    description:
      "Providing iftar meals to 500 people across 4 masjids during the holy month of Ramadan.",
    location: "4 Masjids",
    raised: 18000,
    target: 25000,
    supporters: 142,
    progress: 72,
    imageUrl: "/lovable-uploads/69b858b2-3663-4314-8fa3-eae5479148b3.png",
  },
  {
    id: 2,
    title: "60 Eid Gifts for Matero Orphanage",
    description:
      "Bringing joy and celebration to orphaned children with special Eid gifts and treats.",
    location: "Matero Orphanage",
    raised: 4500,
    target: 6000,
    supporters: 38,
    progress: 75,
    imageUrl: "/lovable-uploads/fbcfdc66-e534-419b-ab4e-6c6f85db49cc.png",
  },
  {
    id: 3,
    title: "May - 95 Blanket Distribution in John Howard",
    description:
      "Providing warmth and comfort through blanket distribution to families in need.",
    location: "John Howard",
    raised: 2850,
    target: 4000,
    supporters: 28,
    progress: 71,
    imageUrl: "/lovable-uploads/ea40fef9-8fb6-441f-af02-fcd42846058b.png",
  },
];

export const siteStats = {
  articles: articles.length,
  ebooks: publications.length,
  audioTracks: audioTracks.length,
  speakers: speakers.length,
  activeProjects: welfareProjects.length,
  totalRaised: welfareProjects.reduce((sum, project) => sum + project.raised, 0),
};

// Not tracked in code; update from site analytics.
export const totalVisits = 25000;

export const impactStats = [
  { key: "articles", label: "Articles", value: articles.length, suffix: "" },
  { key: "ebooks", label: "E-books", value: publications.length, suffix: "" },
  { key: "audios", label: "Audio lectures", value: audioTracks.length, suffix: "" },
  { key: "visits", label: "Visits", value: totalVisits, suffix: "+" },
] as const;
