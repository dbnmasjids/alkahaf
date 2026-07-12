
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ArticlesPublications from "@/components/ArticlesPublications";
import AudioSection from "@/components/AudioSection/AudioSection";
import NoticesSection from "@/components/NoticesSection";
import WelfareSection from "@/components/WelfareSection";
import NewsletterSection from "@/components/NewsletterSection";
import CounterSection from "@/components/CounterSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { useDisplayMode } from "@/hooks/useDisplayMode";
import IslamicInsightsSummaryCard from "@/components/SummaryCards/IslamicInsightsSummaryCard";
import AudioLibrarySummaryCard from "@/components/SummaryCards/AudioLibrarySummaryCard";
import WelfareProjectsSummaryCard from "@/components/SummaryCards/WelfareProjectsSummaryCard";
import { siteStats } from "@/data/siteContent";

const Index = () => {
  const { displayModes } = useDisplayMode();
  const hasSummaryCards = displayModes.insights === 'dedicated' || 
                         displayModes.audio === 'dedicated' || 
                         displayModes.welfare === 'dedicated';

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <HeroSection />
      
      {hasSummaryCards && (
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
          {/* Elegant background decoration */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl transform -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl transform translate-y-1/2"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-block mb-4">
                <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-primary mx-auto mb-6 rounded-full"></div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent">
                Explore Our Resources
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Discover our comprehensive collection of Islamic knowledge including scholarly articles, 
                downloadable e-books, enlightening audio lectures, and community welfare initiatives 
                designed to enrich your spiritual journey and strengthen your faith.
              </p>
              <div className="mt-8 flex justify-center">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {displayModes.insights === 'dedicated' && (
              <IslamicInsightsSummaryCard 
                articlesCount={siteStats.articles}
                ebooksCount={siteStats.ebooks}
              />
              )}
              {displayModes.audio === 'dedicated' && (
                <AudioLibrarySummaryCard 
                  tracksCount={siteStats.audioTracks}
                  speakersCount={siteStats.speakers}
                />
              )}
              {displayModes.welfare === 'dedicated' && (
                <WelfareProjectsSummaryCard 
                  activeProjects={siteStats.activeProjects}
                  totalRaised={siteStats.totalRaised}
                />
              )}
            </div>
          </div>
        </section>
      )}
      
      {displayModes.insights === 'home' && <ArticlesPublications />}
      {displayModes.audio === 'home' && <AudioSection />}
      <NoticesSection />
      {displayModes.welfare === 'home' && <WelfareSection />}
      <NewsletterSection />
      <CounterSection />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
