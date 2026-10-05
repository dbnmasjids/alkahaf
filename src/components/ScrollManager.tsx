import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Opens each newly visited page at the top, or at the `#section` named in the URL once it has rendered.
 * Back/forward navigation is left to the browser so it can restore the previous position.
 */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!hash) {
      if (navigationType !== "POP") {
        window.scrollTo(0, 0);
      }
      return;
    }

    let frame = 0;
    let attempts = 0;
    const scrollToTarget = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else if (attempts++ < 60) {
        frame = window.requestAnimationFrame(scrollToTarget);
      }
    };

    scrollToTarget();
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollManager;
