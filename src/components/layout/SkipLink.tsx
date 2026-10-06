import type { MouseEvent } from "react";

/** Moves keyboard focus past the navigation; handled in JS so the router never sees a hash change. */
const SkipLink = () => {
  const skipToMain = (event: MouseEvent<HTMLAnchorElement>) => {
    const main = document.getElementById("main");
    if (!main) return;
    event.preventDefault();
    main.setAttribute("tabindex", "-1");
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  };

  return (
    <a
      href="#main"
      onClick={skipToMain}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[hsl(215_32%_14%)] focus:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] focus:outline-none focus:ring-2 focus:ring-white"
    >
      Skip to content
    </a>
  );
};

export default SkipLink;
