import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import WelfareSection from "@/components/WelfareSection";

const WelfareProjects = () => {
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
            <h1 className="text-3xl font-bold">Welfare Projects</h1>
            <p className="text-muted-foreground">Support our community initiatives and charitable work</p>
          </div>
        </div>
        
        <WelfareSection />
      </div>
    </div>
  );
};

export default WelfareProjects;