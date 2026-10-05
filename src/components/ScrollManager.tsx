import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { getScrollPosition, rememberOrigin, saveScrollPosition } from "@/lib/navMemory";

/** Frames to wait for a lazy page or late content to become tall enough to scroll into. */
const MAX_FRAMES = 60;

/**
 * Opens each newly visited page at the top, or at the `#section` named in the URL once it has rendered.
 * Back/forward returns to the exact position the visitor left that page at.
 */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const keyRef = useRef(key);
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const handleScroll = () => saveScrollPosition(keyRef.current, window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Layout effect so the scroll clamp caused by the new page is recorded under the new entry.
  useLayoutEffect(() => {
    keyRef.current = key;
    if (navigationType === "PUSH" && previousPath.current) {
      rememberOrigin(key, previousPath.current);
    }
    previousPath.current = pathname;
  }, [key, pathname, navigationType]);

  useEffect(() => {
    let frame = 0;
    let attempts = 0;
    const saved = navigationType === "POP" ? getScrollPosition(key) : undefined;

    if (saved !== undefined) {
      const restore = () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll >= saved || attempts++ >= MAX_FRAMES) {
          window.scrollTo(0, saved);
        } else {
          frame = window.requestAnimationFrame(restore);
        }
      };
      restore();
    } else if (hash) {
      const scrollToTarget = () => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        } else if (attempts++ < MAX_FRAMES) {
          frame = window.requestAnimationFrame(scrollToTarget);
        }
      };
      scrollToTarget();
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollManager;
