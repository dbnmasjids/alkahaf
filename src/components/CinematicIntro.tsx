import { useEffect, useState } from "react";
import { LOGO_IMAGE } from "@/data/assets";
import { markIntroPlayed } from "@/lib/intro";

const HOLD_MS = 1600;
const OPEN_MS = 1100;

const curtainClass =
  "absolute inset-x-0 h-1/2 bg-[hsl(214_50%_10%)] transition-transform [transition-duration:1100ms] [transition-timing-function:cubic-bezier(0.76,0,0.24,1)]";

const CinematicIntro = ({ onReveal }: { onReveal: () => void }) => {
  const [phase, setPhase] = useState<"title" | "opening" | "done">("title");

  useEffect(() => {
    markIntroPlayed();

    const skip = () => setPhase((current) => (current === "title" ? "opening" : current));
    const timer = window.setTimeout(skip, HOLD_MS);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((event) => window.addEventListener(event, skip, { passive: true }));

    return () => {
      window.clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, skip));
    };
  }, []);

  useEffect(() => {
    if (phase !== "opening") {
      return;
    }
    onReveal();
    const timer = window.setTimeout(() => setPhase("done"), OPEN_MS);
    return () => window.clearTimeout(timer);
  }, [phase, onReveal]);

  if (phase === "done") {
    return null;
  }

  const opening = phase === "opening";

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div className={`${curtainClass} top-0 ${opening ? "-translate-y-full" : ""}`} />
      <div className={`${curtainClass} bottom-0 ${opening ? "translate-y-full" : ""}`} />

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,hsl(38_60%_50%/0.14),transparent_55%)] transition-[opacity,transform,filter] duration-500 ease-out ${
          opening ? "scale-110 opacity-0 blur-sm" : ""
        }`}
      >
        <img
          src={LOGO_IMAGE}
          alt=""
          width="86"
          height="112"
          className="h-24 w-auto animate-intro-logo drop-shadow-[0_0_28px_hsl(38_70%_55%/0.45)] sm:h-28"
        />
        <span
          className="mt-7 h-px w-44 animate-draw-line bg-gradient-to-r from-transparent via-gold to-transparent sm:w-56"
          style={{ animationDelay: "450ms" }}
        />
        <p
          className="mt-5 animate-tracking-in text-[11px] font-medium uppercase tracking-[0.42em] text-white/75 sm:text-xs"
          style={{ animationDelay: "650ms" }}
        >
          Al Kahaf Publications
        </p>
      </div>
    </div>
  );
};

export default CinematicIntro;
