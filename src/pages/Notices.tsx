import { ArrowLeft, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import NoticesSection from "@/components/NoticesSection";

const Notices = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="relative mb-6 md:mb-8 p-4 md:p-6 bg-gradient-to-br from-orange-50 to-white rounded-xl md:rounded-2xl border border-orange-200 shadow-lg dark:from-orange-950/20 dark:to-background dark:border-orange-800/30">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-xl md:rounded-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500 rounded-lg md:rounded-xl flex items-center justify-center shadow-md">
                  <Bell className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                
                <div>
                  <h1 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                    Notices & Announcements
                  </h1>
                  <p className="text-xs md:text-sm text-orange-600/70 font-medium">
                    Stay updated with our latest programs and events
                  </p>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                onClick={() => navigate('/')}
                className="flex items-center gap-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white transition-all duration-300 text-sm"
              >
                <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
        
        <NoticesSection />
      </div>
    </div>
  );
};

export default Notices;