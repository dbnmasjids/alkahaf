import { Suspense, lazy, useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import type { FooterModalType } from "./FooterModals";

const FooterModals = lazy(() => import("./FooterModals"));
import { LOGO_IMAGE } from "@/data/assets";
import { CONTACT_EMAIL, CONTACT_LOCATION, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, INSTAGRAM_URL } from "@/data/contact";

const bottomLinks: { type: FooterModalType; label: string }[] = [
  { type: "about", label: "About" },
  { type: "guide", label: "Guide" },
  { type: "sitemap", label: "Sitemap" },
];

const quickLinks = [
  { name: "Islamic Insights", to: "/islamic-insights" },
  { name: "Audio Library", to: "/audio-library" },
  { name: "Notices", to: "/notices" },
  { name: "Welfare Projects", to: "/welfare-projects" },
];

const contactItems = [
  { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: "Phone", value: CONTACT_PHONE_DISPLAY, href: CONTACT_PHONE_HREF },
  { icon: MapPin, label: "Location", value: CONTACT_LOCATION },
];

const instagramButtonClass =
  "flex h-8 w-8 items-center justify-center rounded-[10px] bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)] text-white ring-1 ring-white/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_4px_12px_-4px_rgba(0,0,0,0.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_6px_16px_-4px_rgba(214,36,159,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

const headingClass = "eyebrow mb-5 text-gold";
const contactCardClass =
  "group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-left transition-colors duration-200";

const Footer = () => {
  const [modalType, setModalType] = useState<FooterModalType | null>(null);
  const [modalsLoaded, setModalsLoaded] = useState(false);

  const openModal = (type: FooterModalType) => {
    setModalsLoaded(true);
    setModalType(type);
  };

  return (
    <footer data-nav-theme="dark" className="relative bg-primary text-primary-foreground">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="container mx-auto px-5 pt-14 pb-24 sm:pb-8 md:px-4 md:pt-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left">
            <Link to="/" className="mb-5 flex items-center gap-3">
              <img
                src={LOGO_IMAGE}
                alt="Al Kahaf Publications logo"
                className="h-12 w-auto"
                width="37"
                height="48"
                loading="lazy"
              />
              <div className="text-left">
                <p className="text-xl font-bold leading-tight">Al Kaḥaf</p>
                <p className="text-sm text-primary-foreground/70">Publications</p>
              </div>
            </Link>
            <p className="font-display text-lg italic text-gold/90 mb-3">
              Wisdom for the Mind, Light for the Soul
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/70 mb-6">
              Providing authentic Islamic knowledge and fostering community growth in Zambia and beyond.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Al Kahaf Publications on Instagram"
              className={instagramButtonClass}
            >
              <Instagram className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer" className="text-center md:col-span-3 md:text-left">
            <h4 className={headingClass}>Explore</h4>
            <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-1 md:gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="flex h-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-primary-foreground/85 transition-colors duration-200 hover:border-gold/40 hover:text-gold md:justify-start md:border-0 md:bg-transparent md:p-0"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div id="contact" className="text-center md:col-span-4 md:text-left">
            <h4 className={headingClass}>Get in Touch</h4>
            <ul className="mx-auto flex max-w-sm flex-col gap-2.5 md:mx-0 md:max-w-none">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <item.icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-primary-foreground/50">
                        {item.label}
                      </span>
                      <span className="block truncate text-sm font-medium text-white">{item.value}</span>
                    </span>
                    {item.href && (
                      <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-primary-foreground/40 transition-colors duration-200 group-hover:text-gold" />
                    )}
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} className={`${contactCardClass} hover:border-gold/40`}>
                        {content}
                      </a>
                    ) : (
                      <div className={contactCardClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-3 text-sm">
              {bottomLinks.map((link, i) => (
                <span key={link.type} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/50" />}
                  <button
                    type="button"
                    onClick={() => openModal(link.type)}
                    className="text-primary-foreground/75 transition-colors duration-200 hover:text-gold"
                  >
                    {link.label}
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <img
                src={LOGO_IMAGE}
                alt=""
                className="h-9 w-auto sm:h-7"
                width="28"
                height="36"
                loading="lazy"
              />
              <p className="border-l border-white/15 pl-3 text-left text-xs leading-snug text-primary-foreground/60 sm:text-sm">
                © 2027 Al Kaḥaf Publications.{" "}
                <span className="block sm:inline">All Rights Reserved.</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {modalsLoaded && (
        <Suspense fallback={null}>
          <FooterModals modalType={modalType} onClose={() => setModalType(null)} />
        </Suspense>
      )}
    </footer>
  );
};

export default Footer;
