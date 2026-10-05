
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import NoticesSection from "@/components/NoticesSection";
import NewsletterSection from "@/components/NewsletterSection";
import CounterSection from "@/components/CounterSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import IslamicInsightsSummaryCard from "@/components/SummaryCards/IslamicInsightsSummaryCard";
import AudioLibrarySummaryCard from "@/components/SummaryCards/AudioLibrarySummaryCard";
import WelfareProjectsSummaryCard from "@/components/SummaryCards/WelfareProjectsSummaryCard";
import { siteStats } from "@/data/siteContent";

const BACKDROP_IMAGE = "/lovable-uploads/15231b90-b8ec-43d0-8ad5-a2b1481a4110.png";

const Index = () => {
  return (
    <div className="relative isolate min-h-screen">
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url('${BACKDROP_IMAGE}')` }}
        aria-hidden="true"
      />
      <Navigation />
      <main>
        <HeroSection />
        <section data-nav-theme="dark" className="relative overflow-hidden py-24 md:py-32 bg-[hsl(212_50%_14%/0.72)] backdrop-blur-2xl backdrop-saturate-150">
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
              <IslamicInsightsSummaryCard
                articlesCount={siteStats.articles}
                ebooksCount={siteStats.ebooks}
              />
              <AudioLibrarySummaryCard
                tracksCount={siteStats.audioTracks}
                speakersCount={siteStats.speakers}
              />
              <WelfareProjectsSummaryCard
                activeProjects={siteStats.activeProjects}
                totalRaised={siteStats.totalRaised}
              />
            </div>
          </div>
        </section>
        <NoticesSection onPhoto />
        <NewsletterSection />
        <CounterSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
