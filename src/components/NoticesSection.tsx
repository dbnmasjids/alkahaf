
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import NoticesControlPanel from "./NoticesControlPanel";

const NoticesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [upcomingNotices, setUpcomingNotices] = useState<any[]>([]);
  const [infoNotices, setInfoNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);

  const fetchNotices = async () => {
    try {
      const { data: notices, error } = await supabase
        .from('notices')
        .select('*')
        .eq('is_active', true)
        .order('priority', { ascending: false });

      if (error) {
        console.error('Error fetching notices:', error);
        return;
      }

      const upcoming = notices.filter(notice => notice.notice_type === 'upcoming');
      const info = notices.filter(notice => notice.notice_type === 'info');

      setUpcomingNotices(upcoming);
      setInfoNotices(info);
    } catch (error) {
      console.error('Error fetching notices:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const notices = upcomingNotices; // Use for slider

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % notices.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + notices.length) % notices.length);
  };

  const updateSlider = () => {
    const slides = document.querySelectorAll('.slider-card');
    slides.forEach((slide, index) => {
      const offset = index - currentSlide;
      const slideElement = slide as HTMLElement;

      if (offset === 0) {
        slideElement.style.transform = 'translateX(-50%) translateZ(0px) rotateY(0deg) scale(1)';
        slideElement.style.zIndex = '10';
        slideElement.style.opacity = '1';
      } else if (offset === 1) {
        slideElement.style.transform = 'translateX(-20%) translateZ(-200px) rotateY(-25deg) scale(0.8)';
        slideElement.style.zIndex = '5';
        slideElement.style.opacity = '0.7';
      } else if (offset === -1) {
        slideElement.style.transform = 'translateX(-80%) translateZ(-200px) rotateY(25deg) scale(0.8)';
        slideElement.style.zIndex = '5';
        slideElement.style.opacity = '0.7';
      } else {
        slideElement.style.opacity = '0';
        slideElement.style.zIndex = '0';
      }
    });
  };

  useEffect(() => {
    updateSlider();
  }, [currentSlide]);

  useEffect(() => {
    if (notices.length === 0) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [notices.length]);

  return (
    <section 
      id="notices" 
      className="py-20 bg-accent/30 border-b-[3px] border-border relative"
      onDoubleClick={() => setIsControlPanelOpen(true)}
    >
      {/* Admin Control Button */}
      <Button
        variant="outline"
        size="sm"
        className="absolute top-4 right-4 z-10 opacity-50 hover:opacity-100 transition-opacity"
        onClick={() => setIsControlPanelOpen(true)}
      >
        <Settings className="h-4 w-4" />
      </Button>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            NOTICES
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay informed about the latest events, programs, and announcements
          </p>
        </div>

        <Tabs defaultValue="upcoming" className="w-full">
          <div className="flex justify-center mb-10 md:mb-16">
            <TabsList className="bg-background shadow-elegant rounded-full p-1 w-full max-w-sm">
              <TabsTrigger 
                value="upcoming" 
                className="flex-1 rounded-full data-[state=active]:bg-dark-yellow data-[state=active]:text-background"
              >
                Upcoming
              </TabsTrigger>
              <TabsTrigger 
                value="info" 
                className="flex-1 rounded-full data-[state=active]:bg-dark-yellow data-[state=active]:text-background"
              >
                Info
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="upcoming">
            {loading ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">Loading notices...</p>
              </div>
            ) : notices.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No upcoming notices at this time.</p>
              </div>
            ) : (
              <div className="relative mb-8 md:mb-12">
                <div className="relative h-[500px] md:h-[600px] flex items-center justify-center" style={{ perspective: "1200px" }}>
                  {notices.map((notice, index) => (
                    <div
                      key={notice.id}
                      className="slider-card absolute left-1/2 transition-all duration-700 ease-out cursor-pointer"
                    >
                      <div className="rounded-xl shadow-elegant overflow-hidden w-80 h-[450px] md:h-[500px] bg-transparent">
                        <img 
                          src={notice.poster_url} 
                          alt={notice.title}
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-background/90 hover:bg-background shadow-elegant rounded-full hidden md:flex"
                  onClick={prevSlide}
                >
                  <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
                </Button>
                
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-background/90 hover:bg-background shadow-elegant rounded-full hidden md:flex"
                  onClick={nextSlide}
                >
                  <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
                </Button>

                <div className="flex justify-center mt-8 md:mt-10 space-x-2">
                  {notices.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-colors duration-300 ${
                        index === currentSlide ? 'bg-dark-yellow' : 'bg-muted'
                      }`}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info">
            {loading ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">Loading information...</p>
              </div>
            ) : infoNotices.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No information notices at this time.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {infoNotices.map((notice) => (
                  <div key={notice.id} className="bg-background rounded-xl shadow-elegant overflow-hidden border border-border">
                    <img 
                      src={notice.poster_url} 
                      alt={notice.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground mb-2">{notice.title}</h3>
                      {notice.description && (
                        <p className="text-sm text-muted-foreground mb-3">{notice.description}</p>
                      )}
                      {notice.event_date && (
                        <p className="text-xs text-primary font-medium">
                          {new Date(notice.event_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <NoticesControlPanel 
        isOpen={isControlPanelOpen}
        onClose={() => setIsControlPanelOpen(false)}
        onAddNotice={fetchNotices}
      />
    </section>
  );
};

export default NoticesSection;
