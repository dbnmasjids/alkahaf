import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import AudioSection from "@/components/AudioSection/AudioSection";

const AudioLibrary = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Audio Library</h1>
            <p className="text-muted-foreground">Listen to inspiring Islamic lectures and speeches</p>
          </div>
        </div>
        
        <AudioSection />
      </div>
    </div>
  );
};

export default AudioLibrary;