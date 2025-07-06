import { useState, useEffect, useRef } from "react";
import { BookOpen, FileText, Users, Headphones } from "lucide-react";
import CounterSettingsDialog from "./CounterSettingsDialog";

const CounterSection = () => {
  const [counts, setCounts] = useState({
    articles: 0,
    publications: 0,
    speakers: 0,
    audios: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState("/lovable-uploads/746a838f-3a9c-4d5c-8ae3-d0974bb2d6c6.png");
  const sectionRef = useRef<HTMLDivElement>(null);

  const finalCounts = {
    articles: 150,
    publications: 45,
    speakers: 25,
    audios: 320
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounters = () => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        articles: Math.floor(finalCounts.articles * progress),
        publications: Math.floor(finalCounts.publications * progress),
        speakers: Math.floor(finalCounts.speakers * progress),
        audios: Math.floor(finalCounts.audios * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(finalCounts);
      }
    }, stepDuration);
  };

  const counterItems = [
    {
      icon: BookOpen,
      label: "Articles",
      count: counts.articles,
      color: "text-primary"
    },
    {
      icon: FileText,
      label: "Publications",
      count: counts.publications,
      color: "text-secondary"
    },
    {
      icon: Users,
      label: "Speakers",
      count: counts.speakers,
      color: "text-islamic-green"
    },
    {
      icon: Headphones,
      label: "Audios",
      count: counts.audios,
      color: "text-primary"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 overflow-hidden border-b-[3px] border-border cursor-pointer"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
      onDoubleClick={() => setIsSettingsOpen(true)}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sf-pro">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Discover the reach and influence of Al Kaḥaf Publications
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {counterItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group relative p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: isVisible ? 'fade-in 0.6s ease-out forwards' : 'none'
                }}
              >
                {/* Glass morphism effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-lg border border-white/20"></div>
                
                <div className="relative z-10 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-white/20 backdrop-blur-lg border border-white/30">
                      <Icon className={`h-8 w-8 text-white`} />
                    </div>
                  </div>
                  
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-sf-pro">
                    {item.count.toLocaleString()}
                    {item.count > 0 && "+"}
                  </div>
                  
                  <div className="text-lg font-medium text-white/90">
                    {item.label}
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br from-white/30 to-transparent"></div>
              </div>
            );
          })}
        </div>
      </div>
      
      <CounterSettingsDialog
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentImage={backgroundImage}
        onImageChange={setBackgroundImage}
      />
    </section>
  );
};

export default CounterSection;
