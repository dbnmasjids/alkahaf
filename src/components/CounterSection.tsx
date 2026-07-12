import { useState, useEffect, useRef, useCallback } from "react";
import { Globe, Users, Heart, Download, TrendingUp } from "lucide-react";
import CounterSettingsDialog from "./CounterSettingsDialog";

const finalCounts = {
  readers: 25000,
  traffic: 95,
  projects: 100,
  downloads: 10000,
};

const counterThemes = {
  insights: {
    iconBg: "bg-insights-primary",
    textColor: "text-insights-primary",
    pillClass: "bg-insights-primary/10 border-insights-primary/20 text-insights-primary",
    glowClass: "from-insights-primary/20 to-transparent",
    lineClass: "from-insights-primary to-insights-primary/50",
  },
  audio: {
    iconBg: "bg-audio-primary",
    textColor: "text-audio-primary",
    pillClass: "bg-audio-primary/10 border-audio-primary/20 text-audio-primary",
    glowClass: "from-audio-primary/20 to-transparent",
    lineClass: "from-audio-primary to-audio-primary/50",
  },
  welfare: {
    iconBg: "bg-welfare-primary",
    textColor: "text-welfare-primary",
    pillClass: "bg-welfare-primary/10 border-welfare-primary/20 text-welfare-primary",
    glowClass: "from-welfare-primary/20 to-transparent",
    lineClass: "from-welfare-primary to-welfare-primary/50",
  },
  neutral: {
    iconBg: "bg-foreground",
    textColor: "text-foreground",
    pillClass: "bg-foreground/10 border-foreground/20 text-foreground",
    glowClass: "from-foreground/20 to-transparent",
    lineClass: "from-foreground to-foreground/50",
  },
} as const;

const CounterSection = () => {
  const [counts, setCounts] = useState({
    readers: 0,
    traffic: 0,
    projects: 0,
    downloads: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState("/lovable-uploads/746a838f-3a9c-4d5c-8ae3-d0974bb2d6c6.png");
  const sectionRef = useRef<HTMLDivElement>(null);

  const animateCounters = useCallback(() => {
    const duration = 2500;
    const steps = 100;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = window.setInterval(() => {
      currentStep++;
      const progress = 1 - Math.pow(1 - currentStep / steps, 3);

      setCounts({
        readers: Math.floor(finalCounts.readers * progress),
        traffic: Math.floor(finalCounts.traffic * progress),
        projects: Math.floor(finalCounts.projects * progress),
        downloads: Math.floor(finalCounts.downloads * progress),
      });

      if (currentStep >= steps) {
        window.clearInterval(timer);
        setCounts(finalCounts);
      }
    }, stepDuration);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cleanupAnimation: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          cleanupAnimation = animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      cleanupAnimation?.();
    };
  }, [animateCounters, isVisible]);

  const counterItems = [
    {
      icon: Globe,
      label: "Monthly Readers",
      count: counts.readers,
      suffix: "+",
      theme: counterThemes.insights,
    },
    {
      icon: Users,
      label: "Global Traffic", 
      count: counts.traffic,
      suffix: "+",
      theme: counterThemes.audio,
    },
    {
      icon: Heart,
      label: "Projects Completed",
      count: counts.projects,
      suffix: "+",
      theme: counterThemes.welfare,
    },
    {
      icon: Download,
      label: "Total Downloads",
      count: counts.downloads,
      suffix: "+",
      theme: counterThemes.neutral,
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 overflow-hidden border-b-[3px] border-border cursor-pointer"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(30, 58, 138, 0.15), rgba(30, 58, 138, 0.05)), url('${backgroundImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
      onDoubleClick={() => setIsSettingsOpen(true)}
    >
      {/* Elegant background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg">
            <TrendingUp className="h-5 w-5 text-white" />
            <span className="text-white/90 font-medium">Impact Metrics</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-sf-pro">
            Our Impact in 
            <span className="block bg-gradient-to-r from-white via-white/90 to-white bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Discover the reach and influence of Al Kahaf Publications across our
            comprehensive collection of Islamic knowledge and community engagement
          </p>
          
          {/* Decorative line */}
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Enhanced Counter Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-4 md:gap-8 max-w-7xl mx-auto">
          {counterItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-3xl bg-white/20 backdrop-blur-lg border-2 border-white/30 hover:shadow-elegant transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 0.15}s`,
                  animation: isVisible ? 'fade-in 0.8s ease-out forwards' : 'none'
                }}
              >
                {/* Gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                
                {/* Content */}
                <div className="relative z-10 p-8 text-center">
                  {/* Icon with themed background */}
                  <div className="flex justify-center mb-6">
                    <div className={`p-4 rounded-2xl ${item.theme.iconBg} shadow-hover`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  
                   {/* Counter with enhanced styling */}
                  <div className={`text-5xl md:text-6xl font-bold ${item.theme.textColor} mb-3 font-sf-pro`}>
                    <span className="block">
                      {item.count.toLocaleString()}{item.suffix || ""}
                    </span>
                  </div>
                  
                  {/* Label with better typography */}
                  <div className={`text-lg font-semibold ${item.theme.textColor}/80 uppercase tracking-wide`}>
                    {item.label}
                  </div>
                  
                  {/* Growth indicator */}
                  <div className="mt-4 flex justify-center">
                    <div className={`px-3 py-1 rounded-full border ${item.theme.pillClass}`}>
                      <span className="text-sm font-medium">
                        Growing
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div 
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${item.theme.glowClass} pointer-events-none`}
                ></div>
                
                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.theme.lineClass} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* Additional decorative elements */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 text-white/60">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/30"></div>
            <span className="text-sm font-medium">Since our founding</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/30"></div>
          </div>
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
