import { Button } from "@/components/ui/button";
import { BookOpen, Headphones, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden border-b-[3px] border-border px-4 sm:px-6"
      style={{
        backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.05), rgba(30, 58, 138, 0.05)), url('/lovable-uploads/15231b90-b8ec-43d0-8ad5-a2b1481a4110.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-60"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-20 sm:py-24">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-6 sm:mb-8">
            <img 
              src="/lovable-uploads/9420232f-9127-4050-b828-1bc4c77ccbf7.png" 
              alt="Al Kahaf Publications logo" 
              className="h-20 sm:h-24 md:h-32 w-auto mx-auto drop-shadow-lg"
              width="128"
              height="128"
            />
          </div>
          
          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 font-sf-pro tracking-tight leading-tight">
            Al Kahaf
            <span className="block text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-white/90 mt-2">
              Publications
            </span>
          </h1>
          
          {/* Slogan */}
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 font-light px-4">
            Wisdom for the Mind, Light for the Soul
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center mb-12 sm:mb-16 px-4 max-w-lg sm:max-w-none mx-auto">
            <Button 
              variant="insights"
              size="lg" 
              onClick={() => navigate('/islamic-insights')}
              className="hover:scale-105 transition-all duration-300 w-full sm:w-auto sm:min-w-[140px] backdrop-blur-sm text-base py-6 sm:py-3"
              aria-label="Explore Islamic Insights and Articles"
            >
              <BookOpen className="mr-2 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <span>Read</span>
            </Button>
            <Button 
              variant="audio"
              size="lg" 
              onClick={() => navigate('/audio-library')}
              className="hover:scale-105 transition-all duration-300 w-full sm:w-auto sm:min-w-[140px] backdrop-blur-sm text-base py-6 sm:py-3"
              aria-label="Browse Audio Library"
            >
              <Headphones className="mr-2 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <span>Listen</span>
            </Button>
            <Button 
              variant="welfare"
              size="lg" 
              onClick={() => navigate('/welfare-projects')}
              className="hover:scale-105 transition-all duration-300 w-full sm:w-auto sm:min-w-[140px] backdrop-blur-sm text-base py-6 sm:py-3"
              aria-label="Support Welfare Projects"
            >
              <Heart className="mr-2 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <span>Donate</span>
            </Button>
          </div>
          
          {/* Location */}
          <div className="text-white/70 text-sm sm:text-base">
            <p>Based in Lusaka, Zambia</p>
          </div>
        </div>
        
        {/* Scroll Indicator - Hidden on small mobile */}
        <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center" aria-label="Scroll down">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
