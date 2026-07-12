import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notices as noticeData } from "@/data/siteContent";

const NoticesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const notices = useMemo(
    () => noticeData.filter((notice) => notice.is_active && notice.notice_type === "upcoming"),
    []
  );
  const infoNotices = useMemo(
    () => noticeData.filter((notice) => notice.is_active && notice.notice_type === "info"),
    []
  );

  const nextSlide = () => {
    if (!notices.length) {
      return;
    }
    setCurrentSlide((prev) => (prev + 1) % notices.length);
  };

  const prevSlide = () => {
    if (!notices.length) {
      return;
    }
    setCurrentSlide((prev) => (prev - 1 + notices.length) % notices.length);
  };

  useEffect(() => {
    if (!notices.length) {
      return;
    }

    const interval = window.setInterval(nextSlide, 5000);
    return () => window.clearInterval(interval);
  }, [notices.length]);

  return (
    <section id="notices" className="py-20 bg-accent/30 border-b-[3px] border-border relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Notices
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay informed about the latest events, programs, and announcements.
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
            {notices.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No upcoming notices at this time.</p>
              </div>
            ) : (
              <div className="relative mb-8 md:mb-12">
                <div className="relative h-[500px] md:h-[600px] flex items-center justify-center">
                  <div className="rounded-xl shadow-elegant overflow-hidden w-80 h-[450px] md:h-[500px] bg-background border border-border">
                    <img
                      src={notices[currentSlide].poster_url}
                      alt={notices[currentSlide].title}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  </div>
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

                <div className="text-center mt-6">
                  <h3 className="text-xl font-semibold text-foreground">{notices[currentSlide].title}</h3>
                  {notices[currentSlide].event_date && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {new Date(notices[currentSlide].event_date as string).toLocaleDateString()}
                    </p>
                  )}
                  {notices[currentSlide].description && (
                    <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
                      {notices[currentSlide].description}
                    </p>
                  )}
                </div>

                <div className="flex justify-center mt-8 md:mt-10 space-x-2">
                  {notices.map((notice, index) => (
                    <button
                      key={notice.id}
                      className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-colors duration-300 ${
                        index === currentSlide ? "bg-dark-yellow" : "bg-muted"
                      }`}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info">
            {infoNotices.length === 0 ? (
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
    </section>
  );
};

export default NoticesSection;
