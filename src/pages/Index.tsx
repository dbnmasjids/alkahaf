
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

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <main>
        <HeroSection />
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" aria-hidden="true">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl transform -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl transform translate-y-1/2"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <header className="text-center mb-16">
              <div className="inline-block mb-4">
                <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-primary mx-auto mb-6 rounded-full" aria-hidden="true"></div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent">
                Explore Our Resources
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Discover our collection of Islamic articles, publications, audio lectures, and community welfare initiatives.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
