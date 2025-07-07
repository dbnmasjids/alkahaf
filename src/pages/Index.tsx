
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

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <HeroSection />
      <ArticlesPublications />
      <AudioSection />
      <NoticesSection />
      <WelfareSection />
      <NewsletterSection />
      <CounterSection />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
