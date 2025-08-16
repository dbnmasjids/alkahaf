
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Shield } from "lucide-react";
import { useDisplayMode } from "@/hooks/useDisplayMode";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { displayModes } = useDisplayMode();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  const handleNavigation = (itemName: string, href: string) => {
    // If we're not on homepage, first go to homepage
    if (location.pathname !== '/') {
      navigate('/');
      // Wait a bit for navigation to complete, then scroll
      setTimeout(() => scrollToSection(href), 100);
      setIsOpen(false);
      return;
    }

    // Handle navigation based on display mode and item type
    switch (itemName.toLowerCase()) {
      case 'articles':
      case 'publications':
        if (displayModes.insights === 'dedicated') {
          navigate('/islamic-insights');
        } else {
          scrollToSection('#articles');
        }
        break;
      case 'audio':
        if (displayModes.audio === 'dedicated') {
          navigate('/audio-library');
        } else {
          scrollToSection('#audio');
        }
        break;
      case 'notices':
        navigate('/notices');
        break;
      case 'welfare':
        if (displayModes.welfare === 'dedicated') {
          navigate('/welfare-projects');
        } else {
          scrollToSection('#welfare');
        }
        break;
      default:
        scrollToSection(href);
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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => location.pathname !== '/' ? navigate('/') : scrollToSection('#home')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <img 
              src="/lovable-uploads/afca2484-6aab-4993-b140-670e97a67203.png" 
              alt="Al Kahaf Publications" 
              className="w-10 h-10"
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
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.name, item.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </button>
            ))}
            
            {/* Admin Button */}
            {!user && (
              <Button
                onClick={() => navigate('/auth')}
                variant="outline"
                size="sm"
                className="text-xs"
              >
                <Shield className="w-3 h-3 mr-1" />
                Admin
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.name, item.href)}
                  className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name}
                </button>
              ))}
              
              {/* Mobile Admin Button */}
              {!user && (
                <Button
                  onClick={() => navigate('/auth')}
                  variant="outline"
                  size="sm"
                  className="text-xs w-fit"
                >
                  <Shield className="w-3 h-3 mr-1" />
                  Admin
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
