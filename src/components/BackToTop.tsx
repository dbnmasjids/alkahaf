
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const BOTTOM_THRESHOLD = 80;

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isNudging, setIsNudging] = useState(false);
  const wasAtBottom = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD;
      if (atBottom && !wasAtBottom.current) {
        setIsNudging(true);
      }
      wasAtBottom.current = atBottom;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      {isVisible && (
        <Button
          onClick={scrollToTop}
          onAnimationEnd={() => setIsNudging(false)}
          className={`fixed bottom-8 right-8 z-50 rounded-full border border-white/30 bg-gold p-3 text-[hsl(215_32%_14%)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_10px_24px_-8px_rgba(0,0,0,0.5),0_0_20px_2px_hsl(38_70%_55%/0.45)] transition-[background-color,box-shadow] duration-300 hover:bg-[hsl(38_62%_60%)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_10px_24px_-8px_rgba(0,0,0,0.5),0_0_28px_6px_hsl(38_70%_55%/0.6)] ${isNudging ? "motion-safe:animate-nudge" : ""}`}
          size="icon"
        >
          <ArrowUp className="h-5 w-5" />
          <span className="sr-only">Back to top</span>
        </Button>
      )}
    </>
  );
};

export default BackToTop;
