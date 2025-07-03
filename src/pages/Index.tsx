import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ArticlesPublications from "@/components/ArticlesPublications";
import AudioSection from "@/components/AudioSection";
import WelfareSection from "@/components/WelfareSection";
import NewsletterSection from "@/components/NewsletterSection";
import CounterSection from "@/components/CounterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <HeroSection />
      <ArticlesPublications />
      <AudioSection />
      <WelfareSection />
      <NewsletterSection />
      <CounterSection />
      <Footer />
    </div>
  );
};

export default Index;
