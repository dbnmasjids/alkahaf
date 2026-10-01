
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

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
      case 'articles':
      case 'publications':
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
    { name: "Articles", href: "#articles" },
    { name: "Publications", href: "#articles" },
    { name: "Audio", href: "#audio" },
    { name: "Notices", href: "#notices" },
    { name: "Welfare", href: "#welfare" },
    { name: "About", href: "#stay-connected" },
    { name: "Contact", href: "#stay-connected" }
  ];

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => location.pathname !== '/' ? navigate('/') : scrollToSection('#home')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            aria-label="Go to home page"
          >
            <img 
              src="/lovable-uploads/afca2484-6aab-4993-b140-670e97a67203.png" 
              alt="Al Kahaf Publications logo" 
              className="w-10 h-10"
              width="40"
              height="40"
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl text-primary leading-tight">AL KAHAF</span>
              <div className="hidden md:block">
                <span className="text-xs md:text-sm text-muted-foreground font-medium">PUBLICATIONS</span>
              </div>
              <div className="md:hidden">
                <div className="text-xs text-muted-foreground font-medium">
                  <div>Wisdom for the Mind,</div>
                  <div>Light for the Soul</div>
                </div>
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8" role="menubar">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.name, item.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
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
            className="md:hidden py-4 border-t border-border"
            role="menu"
            aria-label="Mobile navigation menu"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.name, item.href)}
                  className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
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
