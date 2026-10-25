import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LOGO_IMAGE } from "@/data/assets";
import { prefetchOnIntent } from "@/lib/prefetch";

const secondaryLinkClass = "underline-offset-4 transition-colors hover:text-white hover:underline";

const HeroSection = () => (
  <section
    id="home"
    className="relative flex min-h-screen items-center supports-[min-height:100svh]:min-h-svh justify-center overflow-hidden px-4 sm:px-6"
    style={{
      backgroundImage: "linear-gradient(180deg, hsl(214 50% 10% / 0.55) 0%, hsl(214 50% 10% / 0.65) 55%, hsl(214 50% 8% / 0.8) 100%)",
    }}
  >
    <div className="relative z-10 container mx-auto px-4 py-28 text-center">
      <div className="mx-auto max-w-3xl">
        <img
          src={LOGO_IMAGE}
          alt="Al Kaḥaf Publications logo"
          className="mx-auto mb-8 h-20 w-[3.84rem] drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-24 sm:w-[4.61rem] md:h-28 md:w-[5.38rem]"
          width="86"
          height="112"
          fetchPriority="high"
          decoding="async"
        />
        <p className="eyebrow mb-6 text-gold [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">Lusaka · Zambia</p>

        <h1 className="text-[clamp(2.75rem,12vw,6rem)] font-medium leading-none text-white sm:text-7xl md:text-8xl">
          Al Kahaf
          <span className="sr-only"> Publications</span>
        </h1>

        <div className="mt-6 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-10 bg-gold/70 sm:w-16" />
          <span className="text-xs font-medium uppercase tracking-[0.45em] text-white/80 sm:text-sm">Publications</span>
          <span className="h-px w-10 bg-gold/70 sm:w-16" />
        </div>

        <p className="mt-10 font-display text-xl italic text-white/85 sm:text-2xl">Wisdom for the Mind, Light for the Soul</p>

        <div className="mt-12 flex flex-col items-center gap-6">
          <Button asChild variant="gold" size="lg" className="h-12 px-8 text-base">
            <Link to="/islamic-insights" {...prefetchOnIntent("/islamic-insights")}>
              Explore the Library
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>

          <div className="flex items-center gap-4 text-sm text-white/75">
            <Link to="/audio-library" className={secondaryLinkClass} {...prefetchOnIntent("/audio-library")}>
              Listen to lectures
            </Link>
            <span className="text-gold/70" aria-hidden="true">
              ·
            </span>
            <Link to="/welfare-projects" className={secondaryLinkClass} {...prefetchOnIntent("/welfare-projects")}>
              Support our projects
            </Link>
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

export default HeroSection;
