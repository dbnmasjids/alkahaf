import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import AudioSection from "@/components/AudioSection/AudioSection";

const AudioLibrary = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-8">
        <div className="relative mb-12 p-8 bg-gradient-to-br from-audio-light to-white rounded-3xl border-2 border-audio-accent shadow-elegant">
          <div className="absolute inset-0 bg-gradient-to-br from-audio-primary/5 to-transparent rounded-3xl"></div>
          
          <div className="relative z-10">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="mb-6 flex items-center gap-2 border-audio-primary text-audio-primary hover:bg-audio-primary hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-audio-primary rounded-2xl flex items-center justify-center shadow-hover">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-audio-primary rounded-sm"></div>
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-audio-primary to-audio-primary/80 bg-clip-text text-transparent mb-2">
                  Audio Library
                </h1>
                <p className="text-lg text-audio-primary/70 font-medium">
                  Listen to inspiring Islamic lectures and enlightening speeches
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <AudioSection />
      </div>
    </div>
  );
};

export default AudioLibrary;