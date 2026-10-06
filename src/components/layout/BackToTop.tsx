import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { goldGlowButton } from "@/lib/styles";

const BOTTOM_THRESHOLD = 80;

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isNudging, setIsNudging] = useState(false);
  const wasAtBottom = useRef(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsVisible(window.scrollY > 300);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD;
      if (atBottom && !wasAtBottom.current) {
        setIsNudging(true);
      }
      wasAtBottom.current = atBottom;
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <Button
      onClick={scrollToTop}
      onAnimationEnd={() => setIsNudging(false)}
      className={`fixed bottom-8 right-8 z-50 p-3 ${goldGlowButton} ${isNudging ? "motion-safe:animate-nudge" : ""}`}
      size="icon"
    >
      <ArrowUp className="h-5 w-5" />
      <span className="sr-only">Back to top</span>
    </Button>
  );
};

export default BackToTop;
