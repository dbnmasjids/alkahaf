
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const beneath = document
        .elementsFromPoint(window.innerWidth / 2, 32)
        .find((el) => !navRef.current?.contains(el));
      setOverHero(Boolean(beneath?.closest('[data-nav-theme="dark"]')));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navigateHomeAndScroll = (href: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToSection(href), 100);
      return;
    }

    scrollToSection(href);
  };

  const handleNavigation = (itemName: string, href: string) => {
    switch (itemName.toLowerCase()) {
      case 'library':
        navigate('/islamic-insights');
        break;
      case 'audio':
        navigate('/audio-library');
        break;
      case 'notices':
        navigate('/notices');
        break;
      case 'welfare':
        navigate('/welfare-projects');
        break;
      default:
        navigateHomeAndScroll(href);
    }
    setIsOpen(false);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { name: "Library", href: "#articles" },
    { name: "Audio", href: "#audio" },
    { name: "Welfare", href: "#welfare" },
    { name: "Notices", href: "#notices" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav 
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${
        overHero
          ? "bg-[hsl(214_50%_10%/0.3)] border-white/10"
          : "bg-background/70 border-border/60 shadow-[0_8px_30px_-20px_hsl(215_32%_14%/0.35)]"
      }`}
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => location.pathname !== '/' ? navigate('/') : scrollToSection('#home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            aria-label="Go to home page"
          >
            <img 
              src="/lovable-uploads/afca2484-6aab-4993-b140-670e97a67203.png" 
              alt="Al Kahaf Publications logo" 
              className="w-10 h-10"
              width="40"
              height="40"
            />
            <div className="flex flex-col items-start">
              <span className={`font-display text-xl font-semibold leading-none transition-colors ${overHero ? "text-white" : "text-primary"}`}>
                Al Kahaf
              </span>
              <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.3em] transition-colors ${overHero ? "text-white/70" : "text-muted-foreground"}`}>
                Publications
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-9" role="menubar">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.name, item.href)}
                className={`text-sm font-medium transition-colors ${
                  overHero ? "text-white/80 hover:text-white" : "text-foreground/70 hover:text-foreground"
                }`}
                aria-label={`Navigate to ${item.name}`}
                role="menuitem"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className={overHero ? "text-white hover:bg-white/10 hover:text-white" : undefined}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div 
            id="mobile-menu"
            className={`md:hidden py-4 border-t ${overHero ? "border-white/10" : "border-border/60"}`}
            role="menu"
            aria-label="Mobile navigation menu"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.name, item.href)}
                  className={`text-left text-sm font-medium transition-colors ${
                    overHero ? "text-white/80 hover:text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-label={`Navigate to ${item.name}`}
                  role="menuitem"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
