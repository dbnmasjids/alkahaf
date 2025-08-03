
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ArticlesPublications from "@/components/ArticlesPublications/ArticlesPublications";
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
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const { displayModes } = useDisplayMode();
  const [stats, setStats] = useState({
    articles: 0,
    publications: 0,
    audioTracks: 0,
    speakers: 0,
    activeProjects: 0,
    totalRaised: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [articlesRes, publicationsRes, audioRes] = await Promise.all([
          (supabase as any).from('articles').select('id', { count: 'exact', head: true }),
          (supabase as any).from('publications').select('id', { count: 'exact', head: true }),
          (supabase as any).from('audio_tracks').select('speaker', { count: 'exact' })
        ]);

        const uniqueSpeakers = new Set(audioRes.data?.map((track: any) => track.speaker)).size;

        setStats({
          articles: articlesRes.count || 0,
          publications: publicationsRes.count || 0,
          audioTracks: audioRes.count || 0,
          speakers: uniqueSpeakers,
          activeProjects: 3, // Static for now
          totalRaised: 150000 // Static for now
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  const hasSummaryCards = displayModes.insights === 'dedicated' || 
                         displayModes.audio === 'dedicated' || 
                         displayModes.welfare === 'dedicated';

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <HeroSection />
      
      {hasSummaryCards && (
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Explore Our Resources</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover our comprehensive collection of Islamic knowledge, audio content, and community initiatives.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {displayModes.insights === 'dedicated' && (
                <IslamicInsightsSummaryCard 
                  articlesCount={stats.articles}
                  publicationsCount={stats.publications}
                />
              )}
              {displayModes.audio === 'dedicated' && (
                <AudioLibrarySummaryCard 
                  tracksCount={stats.audioTracks}
                  speakersCount={stats.speakers}
                />
              )}
              {displayModes.welfare === 'dedicated' && (
                <WelfareProjectsSummaryCard 
                  activeProjects={stats.activeProjects}
                  totalRaised={stats.totalRaised}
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
