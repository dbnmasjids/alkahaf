import { useState, useEffect, useRef, useCallback } from "react";
import { impactStats } from "@/data/siteContent";
import { prefersReducedMotion } from "@/lib/motion";

const tones: Record<(typeof impactStats)[number]["key"], string> = {
  articles: "bg-gradient-to-b from-[hsl(212_55%_30%/0.9)] to-[hsl(212_55%_20%/0.8)]",
  ebooks: "bg-gradient-to-b from-[hsl(38_62%_50%/0.92)] to-[hsl(34_60%_34%/0.85)]",
  audios: "bg-gradient-to-b from-[hsl(352_48%_38%/0.9)] to-[hsl(352_46%_24%/0.8)]",
  visits: "bg-gradient-to-b from-[hsl(214_40%_22%/0.75)] to-[hsl(214_50%_8%/0.7)]",
};

const compactFormat = new Intl.NumberFormat("en", { notation: "compact" });

const CounterSection = () => {
  const [reduceMotion] = useState(prefersReducedMotion);
  const [counts, setCounts] = useState<number[]>(() => impactStats.map((stat) => (reduceMotion ? stat.value : 0)));
  const sectionRef = useRef<HTMLDivElement>(null);

  const animateCounters = useCallback(() => {
    const duration = 2000;
    const steps = 80;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = window.setInterval(() => {
      currentStep++;
      const progress = 1 - Math.pow(1 - currentStep / steps, 3);

      setCounts(impactStats.map((stat) => Math.floor(stat.value * progress)));

      if (currentStep >= steps) {
        window.clearInterval(timer);
        setCounts(impactStats.map((stat) => stat.value));
      }
    }, stepDuration);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || reduceMotion) {
      return;
    }

    let stopAnimation: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          stopAnimation = animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      stopAnimation?.();
    };
  }, [animateCounters, reduceMotion]);

  return (
    <section 
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative py-24 md:py-32 overflow-hidden bg-[hsl(214_50%_8%/0.35)]"
      aria-labelledby="impact-heading"
    >
      <div className="container mx-auto px-4 relative z-10">
        <header className="text-center mb-12 md:mb-20 [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
          <p className="eyebrow mb-5 text-gold">Our Reach</p>
          <h2 id="impact-heading" className="text-4xl md:text-5xl font-medium text-white mb-6">
            Our Library in Numbers
          </h2>
          <p className="text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            A growing collection of Islamic knowledge to read, download and
            listen to.
          </p>
        </header>

        <div 
          className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 max-w-6xl mx-auto"
          role="list"
          aria-label="Impact statistics"
        >
          {impactStats.map((stat, index) => (
            <article
              key={stat.key}
              role="listitem"
              className={`flex flex-col items-center justify-center rounded-lg sm:rounded-xl border border-white/15 ${tones[stat.key]} px-1.5 py-5 sm:px-4 sm:py-8 md:py-10 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_16px_32px_-16px_rgba(0,0,0,0.6)] backdrop-blur-md md:backdrop-blur-xl md:backdrop-saturate-150`}
            >
              <div className="font-sans text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white tabular-nums leading-none mb-2 sm:mb-4">
                {compactFormat.format(counts[index])}{stat.suffix}
              </div>
              <div className="text-[10px] sm:text-sm md:text-base font-medium leading-snug text-white/90">
                {stat.label}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
