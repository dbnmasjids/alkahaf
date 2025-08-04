import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import AudioSection from "@/components/AudioSection/AudioSection";

const AudioLibrary = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="relative mb-6 md:mb-8 p-4 md:p-6 bg-gradient-to-br from-audio-light to-white rounded-xl md:rounded-2xl border border-audio-accent/50 shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-audio-primary/5 to-transparent rounded-xl md:rounded-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-audio-primary rounded-lg md:rounded-xl flex items-center justify-center shadow-md">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-white rounded-md flex items-center justify-center">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-audio-primary rounded-sm"></div>
                  </div>
                </div>
                
                <div>
                  <h1 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-audio-primary to-audio-primary/80 bg-clip-text text-transparent">
                    Audio Library
                  </h1>
                  <p className="text-xs md:text-sm text-audio-primary/70 font-medium">
                    Trusted Islamic audio advices — wherever you are
                  </p>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                onClick={() => navigate('/')}
                className="flex items-center gap-2 border-audio-primary text-audio-primary hover:bg-audio-primary hover:text-white transition-all duration-300 text-sm"
              >
                <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
        
        <AudioSection />
      </div>
    </div>
  );
};

export default AudioLibrary;