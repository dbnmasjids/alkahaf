import { useCallback, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { BookOpen, Headphones, Heart } from "lucide-react";
import CinematicIntro from "@/components/home/CinematicIntro";
import Navigation from "@/components/layout/Navigation";
import HeroSection from "@/components/home/HeroSection";
import NoticesSection from "@/components/notices/NoticesSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import CounterSection from "@/components/home/CounterSection";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import SummaryCard from "@/components/home/SummaryCard";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { siteStats } from "@/data/siteContent";
import { shouldPlayIntro } from "@/lib/intro";
import { getScrollPosition } from "@/lib/navMemory";
import { usePageTitle } from "@/hooks/usePageTitle";

const summaryCards = [
  {
    accent: "insights",
    icon: BookOpen,
    title: "Islamic Insights",
    description: "Explore our collection of Islamic articles and e-books covering spirituality, finance, Quran studies, and more.",
    stats: [
      { value: String(siteStats.articles), label: "Articles" },
      { value: String(siteStats.ebooks), label: "E-books" },
    ],
    cta: "View library",
    to: "/islamic-insights",
  },
  {
    accent: "audio",
    icon: Headphones,
    title: "Audio Library",
    description: "Listen to inspiring Islamic lectures and speeches from renowned scholars covering various topics of Islamic knowledge.",
    stats: [
      { value: String(siteStats.audioTracks), label: "Lectures" },
      { value: String(siteStats.speakers), label: "Speakers" },
    ],
    cta: "Browse audio",
    to: "/audio-library",
  },
  {
    accent: "welfare",
    icon: Heart,
    title: "Welfare Projects",
    description: "Support our community welfare initiatives and help make a difference in people's lives through charitable projects.",
    stats: [
      { value: String(siteStats.activeProjects), label: "Active projects" },
      { value: `$${siteStats.totalRaised.toLocaleString("en-US")}`, label: "Raised" },
    ],
    cta: "View projects",
    to: "/welfare-projects",
  },
] as const;

const Index = () => {
  const { key } = useLocation();
  const navigationType = useNavigationType();
  const [playIntro] = useState(shouldPlayIntro);
  /** Back to a saved spot further down the page: skip the entrance so nothing replays mid-scroll. */
  const [returning] = useState(() => navigationType === "POP" && getScrollPosition(key) !== undefined);
  const [revealed, setRevealed] = useState(!playIntro);
  const reveal = useCallback(() => setRevealed(true), []);
  const animateEntrance = revealed && !returning;
  usePageTitle();

  return (
    <div className="relative isolate min-h-screen">
      {playIntro && <CinematicIntro onReveal={reveal} />}
      <PageBackdrop cinematic={!returning} />
      <Navigation revealed={animateEntrance} />
      <main id="main">
        <HeroSection revealed={animateEntrance} />
        <section data-nav-theme="dark" className="relative overflow-hidden py-24 md:py-32 bg-[hsl(212_50%_14%/0.72)] backdrop-blur-md md:backdrop-blur-2xl md:backdrop-saturate-150">
          <div className="container relative mx-auto px-4">
            <header className="text-center mb-16 md:mb-20 [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
              <p className="eyebrow mb-5 text-gold">The Library</p>
              <h2 className="text-4xl md:text-5xl font-medium text-white mb-6">
                Explore Our Resources
              </h2>
              <p className="text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
                Discover our collection of Islamic articles, publications, audio lectures, and community welfare initiatives.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {summaryCards.map((card, i) => (
                <SummaryCard key={card.to} index={String(i + 1).padStart(2, "0")} {...card} />
              ))}
            </div>
          </div>
        </section>
        <NoticesSection />
        <NewsletterSection />
        <CounterSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
