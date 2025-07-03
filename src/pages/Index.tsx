import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import QuickAccessSection from "@/components/QuickAccessSection";
import ArticlesPublications from "@/components/ArticlesPublications";
import AudioSection from "@/components/AudioSection";
import WelfareSection from "@/components/WelfareSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <HeroSection />
      <QuickAccessSection />
      <ArticlesPublications />
      <AudioSection />
      <WelfareSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
