import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import QuickAccessSection from "@/components/QuickAccessSection";
import FeaturedContent from "@/components/FeaturedContent";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <Navigation />
      <HeroSection />
      <QuickAccessSection />
      <FeaturedContent />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
