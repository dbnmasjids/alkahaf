import { Button } from "@/components/ui/button";
import { BookOpen, Headphones, Heart } from "lucide-react";
import { useDisplayMode } from "@/hooks/useDisplayMode";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const { displayModes } = useDisplayMode();
  const navigate = useNavigate();

  const handleReadClick = () => {
    if (displayModes.insights === 'dedicated') {
      navigate('/islamic-insights');
    } else {
      document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleListenClick = () => {
    if (displayModes.audio === 'dedicated') {
      navigate('/audio-library');
    } else {
      document.getElementById('audio')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDonateClick = () => {
    if (displayModes.welfare === 'dedicated') {
      navigate('/welfare-projects');
    } else {
      document.getElementById('welfare')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden border-b-[3px] border-border"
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
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <img 
              src="/lovable-uploads/9420232f-9127-4050-b828-1bc4c77ccbf7.png" 
              alt="Al Kahaf Publications" 
              className="h-24 md:h-32 w-auto mx-auto drop-shadow-lg"
            />
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-sf-pro tracking-tight">
            Al Kaḥaf
            <span className="block text-2xl md:text-3xl lg:text-4xl font-normal text-white/90 mt-2">
              Publications
            </span>
          </h1>
          
          {/* Slogan */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 font-light">
            Wisdom for the Mind, Light for the Soul
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              variant="insights"
              size="lg" 
              onClick={handleReadClick}
              className="hover:scale-105 transition-all duration-300 min-w-[140px] backdrop-blur-sm"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Read
            </Button>
            <Button 
              variant="audio"
              size="lg" 
              onClick={handleListenClick}
              className="hover:scale-105 transition-all duration-300 min-w-[140px] backdrop-blur-sm"
            >
              <Headphones className="mr-2 h-5 w-5" />
              Listen
            </Button>
            <Button 
              variant="welfare"
              size="lg" 
              onClick={handleDonateClick}
              className="hover:scale-105 transition-all duration-300 min-w-[140px] backdrop-blur-sm"
            >
              <Heart className="mr-2 h-5 w-5" />
              Donate
            </Button>
          </div>
          
          {/* Location */}
          <div className="text-white/70 text-sm">
            <p>Based in Lusaka, Zambia</p>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;