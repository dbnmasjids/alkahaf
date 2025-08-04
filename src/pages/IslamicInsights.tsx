import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ArticlesPublications from "@/components/ArticlesPublications/ArticlesPublications";

const IslamicInsights = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-8">
        <div className="relative mb-12 p-8 bg-gradient-to-br from-insights-light to-white rounded-3xl border-2 border-insights-accent shadow-elegant">
          <div className="absolute inset-0 bg-gradient-to-br from-insights-primary/5 to-transparent rounded-3xl"></div>
          
          <div className="relative z-10">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="mb-6 flex items-center gap-2 border-insights-primary text-insights-primary hover:bg-insights-primary hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-insights-primary rounded-2xl flex items-center justify-center shadow-hover">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-insights-primary rounded-sm"></div>
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-insights-primary to-insights-primary/80 bg-clip-text text-transparent mb-2">
                  Islamic Insights
                </h1>
                <p className="text-lg text-insights-primary/70 font-medium">
                  Explore our comprehensive collection of Islamic knowledge and wisdom
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <ArticlesPublications />
      </div>
    </div>
  );
};

export default IslamicInsights;