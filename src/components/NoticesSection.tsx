
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const NoticesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const notices = [
    {
      id: 1,
      image: "/lovable-uploads/ea40fef9-8fb6-441f-af02-fcd42846058b.png",
      title: "Signs of the Hour - Special Program"
    },
    {
      id: 2,
      image: "/lovable-uploads/fe554b02-2364-4c3e-90c7-aeaba6af1385.png",
      title: "Zambia Programme Schedule"
    },
    {
      id: 3,
      image: "/lovable-uploads/f725318d-2955-4deb-ab4a-286787b476c8.png",
      title: "Hazrat Moulana Fazlur Rahman Azmi Program"
    },
    {
      id: 4,
      image: "/lovable-uploads/69b858b2-3663-4314-8fa3-eae5479148b3.png",
      title: "Dilemmas Facing the Youth"
    },
    {
      id: 5,
      image: "/lovable-uploads/b1ce7ce5-eac8-4226-9d40-857e1075611a.png",
      title: "Turkey/Syria Earthquake Report"
    },
    {
      id: 6,
      image: "/lovable-uploads/791a675b-c150-4e6a-be54-48833a6c3613.png",
      title: "Zambia Programme Details"
    },
    {
      id: 7,
      image: "/lovable-uploads/d3ca1919-749b-43f7-a542-07776013dd2c.png",
      title: "Islaahi Programme"
    },
    {
      id: 8,
      image: "/lovable-uploads/514cf2b8-afa8-433c-b94e-af1f31443489.png",
      title: "Annual Islaahi Jalsa"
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

  // Auto-rotate slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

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
                        style={{ 
                          objectFit: 'contain',
                          display: 'block',
                          width: '100%',
                          height: '100%'
                        }}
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
