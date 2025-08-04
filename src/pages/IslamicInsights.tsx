import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ArticlesPublications from "@/components/ArticlesPublications/ArticlesPublications";

const IslamicInsights = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-8">
        <div className="relative mb-8 md:mb-12 p-4 md:p-8 bg-gradient-to-br from-insights-light to-white rounded-2xl md:rounded-3xl border-2 border-insights-accent shadow-elegant">
          <div className="absolute inset-0 bg-gradient-to-br from-insights-primary/5 to-transparent rounded-2xl md:rounded-3xl"></div>
          
          <div className="relative z-10">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="mb-4 md:mb-6 flex items-center gap-2 border-insights-primary text-insights-primary hover:bg-insights-primary hover:text-white transition-all duration-300 text-sm md:text-base"
            >
              <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
              Back to Home
            </Button>
            
            <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-insights-primary rounded-xl md:rounded-2xl flex items-center justify-center shadow-hover">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-insights-primary rounded-sm"></div>
                </div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-insights-primary to-insights-primary/80 bg-clip-text text-transparent mb-1 md:mb-2">
                  Islamic Insights
                </h1>
                <p className="text-sm md:text-lg text-insights-primary/70 font-medium leading-relaxed">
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