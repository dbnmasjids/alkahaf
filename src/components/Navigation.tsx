
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Articles", href: "#articles" },
    { name: "Publications", href: "#articles" },
    { name: "Audio", href: "#audio" },
    { name: "Notices", href: "#notices" },
    { name: "Welfare", href: "#welfare" },
    { name: "About", href: "#newsletter" },
    { name: "Contact", href: "#newsletter" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/9420232f-9127-4050-b828-1bc4c77ccbf7.png" 
              alt="Al Kahaf Publications" 
              className="h-10 w-auto"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-primary font-sf-pro">Al Kaḥaf</h1>
              <p className="text-xs text-muted-foreground">Publications</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium text-sm"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              variant="default" 
              className="bg-gradient-accent hover:scale-105 transition-transform duration-200"
              onClick={() => scrollToSection("#welfare")}
            >
              Donate
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                <div className="flex items-center space-x-3 pb-4 border-b border-border">
                  <img 
                    src="/lovable-uploads/9420232f-9127-4050-b828-1bc4c77ccbf7.png" 
                    alt="Al Kahaf Publications" 
                    className="h-8 w-auto"
                  />
                  <div>
                    <h1 className="text-lg font-bold text-primary">Al Kaḥaf</h1>
                    <p className="text-xs text-muted-foreground">Publications</p>
                  </div>
                </div>
                
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="block py-2 text-foreground hover:text-primary transition-colors duration-200 font-medium text-left"
                  >
                    {item.name}
                  </button>
                ))}
                
                <Button 
                  className="mt-6 bg-gradient-accent w-full"
                  onClick={() => scrollToSection("#welfare")}
                >
                  Donate
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
