
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { AdminIndicator } from "./admin/AdminIndicator";
import FooterModals from "./FooterModals";

const Footer = () => {
  const [modalType, setModalType] = useState<string | null>(null);

  const quickLinks = [
    { name: "Articles", href: "#articles" },
    { name: "Publications", href: "#articles" },
    { name: "Audio", href: "#audio" },
    { name: "Notices", href: "#notices" },
    { name: "Welfare", href: "#welfare" }
  ];

  const stayConnectedLinks = [
    { name: "About", href: "#newsletter" },
    { name: "Contact", href: "#newsletter" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Youtube, href: "#", name: "YouTube" }
  ];

  const handleModalOpen = (type: string) => {
    setModalType(type);
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/lovable-uploads/afca2484-6aab-4993-b140-670e97a67203.png" 
                alt="Al Kahaf Publications" 
                className="h-12 w-auto"
              />
              <div>
                <h3 className="text-xl font-bold">Al Kaḥaf</h3>
                <p className="text-sm text-primary-foreground/80">Publications</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              Wisdom for the Mind, Light for the Soul. Providing authentic Islamic knowledge and fostering community growth in Zambia and beyond.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="sm"
                  className="text-primary-foreground/80 hover:text-secondary hover:bg-primary-foreground/10 transition-colors duration-200"
                  asChild
                >
                  <a href={social.href} aria-label={social.name}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Email</p>
                  <a href="mailto:alkahafpublications@gmail.com" className="text-sm font-medium hover:text-secondary transition-colors duration-200">
                    alkahafpublications@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Phone</p>
                  <a href="tel:+260777542408" className="text-sm font-medium hover:text-secondary transition-colors duration-200">
                    +260: 777 542 408
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Location</p>
                  <p className="text-sm font-medium">
                    Lusaka, Zambia
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div id="stay-connected">
            <h4 className="text-lg font-semibold mb-6">Stay Connected</h4>
            <ul className="space-y-3 mb-4">
              {stayConnectedLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Subscribe to receive our latest content and updates.
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder-primary-foreground/60 focus:bg-primary-foreground/20"
              />
              <Button 
                className="w-full bg-gradient-accent hover:scale-105 transition-transform duration-200"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mb-4 md:mb-0">
              <p className="text-primary-foreground/80 text-sm">
                © 2026 Simtech W for Al Kaḥaf Publications. All Rights Reserved.
              </p>
              <AdminIndicator />
            </div>
            <div className="flex space-x-6 text-sm">
              <button 
                onClick={() => handleModalOpen("privacy")}
                className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => handleModalOpen("terms")}
                className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => handleModalOpen("sitemap")}
                className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
              >
                Sitemap
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <FooterModals 
        modalType={modalType} 
        onClose={() => setModalType(null)} 
      />
    </footer>
  );
};

export default Footer;
