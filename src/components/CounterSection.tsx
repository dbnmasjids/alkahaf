import { useState, useEffect, useRef } from "react";
import { Globe, Users, Heart, Download, TrendingUp } from "lucide-react";
import CounterSettingsDialog from "./CounterSettingsDialog";

const CounterSection = () => {
  const [counts, setCounts] = useState({
    readers: 0,
    countries: 0,
    raised: 0,
    downloads: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState("/lovable-uploads/746a838f-3a9c-4d5c-8ae3-d0974bb2d6c6.png");
  const sectionRef = useRef<HTMLDivElement>(null);

  const finalCounts = {
    readers: 25000,
    countries: 15,
    raised: 250000,
    downloads: 10000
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
    const duration = 2500; // 2.5 seconds for smoother animation
    const steps = 100;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = easeOutCubic(currentStep / steps);

      setCounts({
        readers: Math.floor(finalCounts.readers * progress),
        countries: Math.floor(finalCounts.countries * progress),
        raised: Math.floor(finalCounts.raised * progress),
        downloads: Math.floor(finalCounts.downloads * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(finalCounts);
      }
    }, stepDuration);
  };

  // Smooth easing function for better animation feel
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const counterItems = [
    {
      icon: Globe,
      label: "Monthly Readers",
      count: counts.readers,
      suffix: "+",
      theme: "insights",
      bgClass: "bg-insights-light border-insights-accent",
      iconBg: "bg-insights-primary",
      textColor: "text-insights-primary",
      glowColor: "insights-primary"
    },
    {
      icon: Users,
      label: "Countries Reached", 
      count: counts.countries,
      suffix: "+",
      theme: "audio",
      bgClass: "bg-audio-light border-audio-accent",
      iconBg: "bg-audio-primary",
      textColor: "text-audio-primary",
      glowColor: "audio-primary"
    },
    {
      icon: Heart,
      label: "Rupees Raised",
      count: counts.raised,
      prefix: "₹",
      suffix: "+",
      theme: "welfare",
      bgClass: "bg-welfare-light border-welfare-accent",
      iconBg: "bg-welfare-primary",
      textColor: "text-welfare-primary",
      glowColor: "welfare-primary"
    },
    {
      icon: Download,
      label: "Total Downloads",
      count: counts.downloads,
      suffix: "+",
      theme: "insights",
      bgClass: "bg-insights-light border-insights-accent",
      iconBg: "bg-insights-secondary",
      textColor: "text-insights-secondary",
      glowColor: "insights-secondary"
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
            Discover the reach and influence of Al Kaḥaf Publications across our 
            comprehensive collection of Islamic knowledge and community engagement
          </p>
          
          {/* Decorative line */}
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Enhanced Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {counterItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`group relative overflow-hidden rounded-3xl ${item.bgClass} border-2 hover:shadow-elegant transition-all duration-500 hover:scale-105 hover:-translate-y-2`}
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
                    <div className={`p-4 rounded-2xl ${item.iconBg} shadow-hover`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  
                  {/* Counter with enhanced styling */}
                  <div className={`text-5xl md:text-6xl font-bold ${item.textColor} mb-3 font-sf-pro`}>
                    <span className="block">
                      {item.prefix || ""}{item.count.toLocaleString()}{item.suffix || ""}
                    </span>
                  </div>
                  
                  {/* Label with better typography */}
                  <div className={`text-lg font-semibold ${item.textColor}/80 uppercase tracking-wide`}>
                    {item.label}
                  </div>
                  
                  {/* Growth indicator */}
                  <div className="mt-4 flex justify-center">
                    <div className={`px-3 py-1 bg-${item.glowColor}/10 rounded-full border border-${item.glowColor}/20`}>
                      <span className={`text-sm text-${item.glowColor} font-medium`}>
                        Growing
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div 
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-${item.glowColor}/20 to-transparent pointer-events-none`}
                ></div>
                
                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${item.glowColor} to-${item.glowColor}/50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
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
