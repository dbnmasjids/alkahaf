import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LOGO_IMAGE } from "@/data/assets";
import { prefetchOnIntent } from "@/lib/prefetch";

const navItems = [
  { name: "Library", to: "/islamic-insights" },
  { name: "Audio", to: "/audio-library" },
  { name: "Welfare", to: "/welfare-projects" },
  { name: "Notices", to: "/notices" },
  { name: "Contact", to: "/#contact" },
];

const linkClass = "text-sm font-medium text-white/80 transition-colors hover:text-white";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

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

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[hsl(214_50%_10%/0.3)] backdrop-blur-xl backdrop-saturate-150"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            onClick={() => location.pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img src={LOGO_IMAGE} alt="" className="h-10 w-10 object-contain" width="40" height="40" />
            <div className="flex flex-col items-start">
              <span className="font-display text-xl font-semibold leading-none text-white">Al Kahaf</span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-white/70">Publications</span>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-9">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link to={item.to} className={linkClass} {...prefetchOnIntent(item.to)}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:bg-white/10 hover:text-white"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </Button>
        </div>

        {isOpen && (
          <ul id="mobile-menu" className="md:hidden flex flex-col gap-4 py-4 border-t border-white/10">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link to={item.to} className={`block ${linkClass}`} {...prefetchOnIntent(item.to)}>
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
