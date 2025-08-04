import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import WelfareSection from "@/components/WelfareSection";

const WelfareProjects = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-8">
        <div className="relative mb-12 p-8 bg-gradient-to-br from-welfare-light to-white rounded-3xl border-2 border-welfare-accent shadow-elegant">
          <div className="absolute inset-0 bg-gradient-to-br from-welfare-primary/5 to-transparent rounded-3xl"></div>
          
          <div className="relative z-10">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="mb-6 flex items-center gap-2 border-welfare-primary text-welfare-primary hover:bg-welfare-primary hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-welfare-primary rounded-2xl flex items-center justify-center shadow-hover">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-welfare-primary rounded-sm"></div>
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-welfare-primary to-welfare-primary/80 bg-clip-text text-transparent mb-2">
                  Welfare Projects
                </h1>
                <p className="text-lg text-welfare-primary/70 font-medium">
                  Support our meaningful community initiatives and charitable work
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <WelfareSection />
      </div>
    </div>
  );
};

export default WelfareProjects;