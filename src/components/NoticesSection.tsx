
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const NoticesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const notices = [
    {
      id: 1,
      image: "https://drive.google.com/thumbnail?id=1-geBISj0Wl3PNK1Ki5AO27BKywFMlh0U&sz=w800",
      title: "Upcoming Notice 1"
    },
    {
      id: 2,
      image: "https://drive.google.com/thumbnail?id=1DudPwqDu8BHPceCie6fcwL2PJrZp2ttS&sz=w800",
      title: "Upcoming Notice 2"
    },
    {
      id: 3,
      image: "https://drive.google.com/thumbnail?id=1POZ_CuqygZ3WR2nMMmyNH0hfo3f9rRrU&sz=w800",
      title: "Upcoming Notice 3"
    }
  ];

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

  return (
    <section id="notices" className="py-20 bg-accent/30 border-b-[3px] border-border">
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
            <div className="relative mb-8 md:mb-12">
              <div className="relative h-80 md:h-96 flex items-center justify-center" style={{ perspective: "1200px" }}>
                {notices.map((notice, index) => (
                  <div
                    key={notice.id}
                    className="slider-card absolute left-1/2 transition-all duration-700 ease-out cursor-pointer"
                  >
                    <div className="bg-background rounded-xl shadow-elegant overflow-hidden w-80 h-80">
                      <img 
                        src={notice.image} 
                        alt={notice.title}
                        className="w-full h-full object-contain"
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
          </TabsContent>

          <TabsContent value="info">
            <div className="text-center py-20">
              <p className="text-muted-foreground">Information content will be displayed here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default NoticesSection;
