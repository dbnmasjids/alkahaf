import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      data-nav-theme="dark"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 sm:px-6"
      style={{
        backgroundImage: "linear-gradient(180deg, hsl(214 50% 10% / 0.55) 0%, hsl(214 50% 10% / 0.65) 55%, hsl(214 50% 8% / 0.8) 100%)",
      }}
    >
      <div className="relative z-10 container mx-auto px-4 py-28 text-center">
        <div className="mx-auto max-w-3xl">
          <img
            src="/lovable-uploads/9420232f-9127-4050-b828-1bc4c77ccbf7.png"
            alt="Al Kahaf Publications logo"
            className="mx-auto mb-8 h-20 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-24 md:h-28"
            width="112"
            height="112"
          />
          <p className="eyebrow mb-6 text-gold [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">Lusaka · Zambia</p>

          <h1 className="text-6xl font-medium leading-none text-white sm:text-7xl md:text-8xl">
            Al Kahaf
          </h1>

          <div className="mt-6 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-10 bg-gold/70 sm:w-16" />
            <span className="text-xs font-medium uppercase tracking-[0.45em] text-white/80 sm:text-sm">
              Publications
            </span>
            <span className="h-px w-10 bg-gold/70 sm:w-16" />
          </div>

          <p className="mt-10 font-display text-xl italic text-white/85 sm:text-2xl">
            Wisdom for the Mind, Light for the Soul
          </p>

          <div className="mt-12 flex flex-col items-center gap-6">
            <Button
              variant="gold"
              size="lg"
              onClick={() => navigate("/islamic-insights")}
              className="h-12 px-8 text-base"
            >
              Explore the Library
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="flex items-center gap-4 text-sm text-white/75">
              <button
                onClick={() => navigate("/audio-library")}
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Listen to lectures
              </button>
              <span className="text-gold/70" aria-hidden="true">·</span>
              <button
                onClick={() => navigate("/welfare-projects")}
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Support our projects
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-10 left-1/2 hidden h-14 w-px -translate-x-1/2 bg-gradient-to-b from-white/0 to-white/50 sm:block"
        aria-hidden="true"
      />
    </section>
  );
};

export default HeroSection;
