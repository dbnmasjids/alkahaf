import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { 
      name: "Articles", 
      href: "#articles",
      submenu: ["Tafsīr", "Seerah", "Youth Topics", "Women's Perspectives", "Society & Culture"]
    },
    { 
      name: "Publications", 
      href: "#publications",
      submenu: ["Books", "Booklets", "Pamphlets", "Translations"]
    },
    { name: "Audio", href: "#audio" },
    { 
      name: "Programs", 
      href: "#programs",
      submenu: ["Weekly Halaqahs", "Webinars", "Youth Camps", "Ramadan Activities"]
    },
    { 
      name: "Welfare", 
      href: "#welfare",
      submenu: ["Ongoing Projects", "Completed Projects", "Donate"]
    },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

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
              <div key={item.name} className="relative group">
                <a
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors duration-200 font-medium text-sm"
                >
                  {item.name}
                </a>
                {item.submenu && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-elegant opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.submenu.map((subItem) => (
                      <a
                        key={subItem}
                        href={`${item.href}/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground first:rounded-t-lg last:rounded-b-lg transition-colors duration-150"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="default" className="bg-gradient-accent hover:scale-105 transition-transform duration-200">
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
                  <div key={item.name} className="space-y-2">
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-2 text-foreground hover:text-primary transition-colors duration-200 font-medium"
                    >
                      {item.name}
                    </a>
                    {item.submenu && (
                      <div className="ml-4 space-y-1">
                        {item.submenu.map((subItem) => (
                          <a
                            key={subItem}
                            href={`${item.href}/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                            onClick={() => setIsOpen(false)}
                            className="block py-1 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                          >
                            {subItem}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                
                <Button className="mt-6 bg-gradient-accent w-full">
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