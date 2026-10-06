import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LOGO_IMAGE } from "@/data/assets";

const navItems = [
  { name: "Library", to: "/islamic-insights" },
  { name: "Audio", to: "/audio-library" },
  { name: "Welfare", to: "/welfare-projects" },
  { name: "Notices", to: "/notices" },
  { name: "Contact", to: "/#contact" },
];

interface NavigationProps {
  /** Drops the bar in; off while the intro covers the page or when returning to a saved spot. */
  revealed?: boolean;
}

const Navigation = ({ revealed = true }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const beneath = document
        .elementsFromPoint(window.innerWidth / 2, 32)
        .find((el) => !navRef.current?.contains(el));
      setOverHero(Boolean(beneath?.closest('[data-nav-theme="dark"]')));
    };
    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.key]);

  const linkTone = overHero ? "text-white/80 hover:text-white" : "text-foreground/70 hover:text-foreground";

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${
        overHero
          ? "bg-[hsl(214_50%_10%/0.3)] border-white/10"
          : "bg-background/70 border-border/60 shadow-[0_8px_30px_-20px_hsl(215_32%_14%/0.35)]"
      } ${revealed ? "motion-safe:animate-drop-in" : ""}`}
      style={{ animationDelay: "900ms" }}
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            onClick={() => location.pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            aria-label="Al Kahaf Publications home"
          >
            <img src={LOGO_IMAGE} alt="" className="h-10 w-10 object-contain" width="40" height="40" />
            <div className="flex flex-col items-start">
              <span className={`font-display text-xl font-semibold leading-none transition-colors ${overHero ? "text-white" : "text-primary"}`}>
                Al Kahaf
              </span>
              <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.3em] transition-colors ${overHero ? "text-white/70" : "text-muted-foreground"}`}>
                Publications
              </span>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-9">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link to={item.to} className={`text-sm font-medium transition-colors ${linkTone}`}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <Button
            variant="ghost"
            size="icon"
            className={`md:hidden ${overHero ? "text-white hover:bg-white/10 hover:text-white" : ""}`}
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </Button>
        </div>

        {isOpen && (
          <ul
            id="mobile-menu"
            className={`md:hidden flex flex-col gap-4 py-4 border-t ${overHero ? "border-white/10" : "border-border/60"}`}
          >
            {navItems.map((item) => (
              <li key={item.name}>
                <Link to={item.to} className={`block text-sm font-medium transition-colors ${linkTone}`}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
