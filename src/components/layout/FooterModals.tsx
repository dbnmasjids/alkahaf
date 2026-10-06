import type { ComponentType } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Headphones, Heart, Bell, Home, Mail, Phone, Menu } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CONTACT_EMAIL as EMAIL,
  CONTACT_PHONE_DISPLAY as PHONE_DISPLAY,
  CONTACT_PHONE_HREF as PHONE_HREF,
} from "@/data/contact";

export type FooterModalType = "about" | "guide" | "sitemap";

interface FooterModalsProps {
  modalType: FooterModalType | null;
  onClose: () => void;
}

const contactLinkClass =
  "inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/50 px-3 py-1.5 text-sm text-foreground transition-colors hover:border-gold/50 hover:text-gold-deep";

const AboutContent = () => (
  <div className="space-y-4 text-sm leading-relaxed text-foreground/75">
    <p className="font-display text-lg italic text-foreground/80">Wisdom for the Mind, Light for the Soul.</p>
    <p>
      Al Kaḥaf Publications is an Islamic publisher based in Lusaka, Zambia. We share authentic
      knowledge through articles, e-books, audio lectures and reminders, open for everyone to read,
      listen to and share.
    </p>
    <p>We also run community welfare projects to support those in need in Zambia and beyond.</p>
    <div className="flex flex-wrap gap-2 pt-2">
      <a href={`mailto:${EMAIL}`} className={contactLinkClass}>
        <Mail className="h-4 w-4 text-gold-deep" aria-hidden="true" />
        {EMAIL}
      </a>
      <a href={PHONE_HREF} className={contactLinkClass}>
        <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
        {PHONE_DISPLAY}
      </a>
    </div>
  </div>
);

interface GuideItem {
  icon: ComponentType<{ className?: string }>;
  title: string;
  body: string;
}

const guideTabs: { value: string; label: string; items: GuideItem[] }[] = [
  {
    value: "read",
    label: "Read & Listen",
    items: [
      {
        icon: BookOpen,
        title: "Islamic Insights",
        body: "Search by title, author or topic at the top of the page. The Articles tab has short reads; tap Read Article to open one in the viewer. The Publications tab has full e-books: Preview opens one in a new tab, Download saves the PDF.",
      },
      {
        icon: Headphones,
        title: "Audio Library",
        body: "Browse lectures by speaker or by title, play them here or download them to listen offline. Recordings are still being added, so some show “Audio link coming soon”.",
      },
      {
        icon: Menu,
        title: "Getting around",
        body: "Use the menu at the top to move between pages. The gold arrow at the bottom right takes you back to the top.",
      },
    ],
  },
  {
    value: "involved",
    label: "Get Involved",
    items: [
      {
        icon: Bell,
        title: "Notices",
        body: "The latest reminders are on the homepage. Use the arrows or dots to browse and tap a poster to see it full size.",
      },
      {
        icon: Heart,
        title: "Welfare Projects",
        body: "See each community project and how far it has come. Contact us to give or volunteer.",
      },
      {
        icon: Mail,
        title: "Contact us",
        body: `Email ${EMAIL} or call ${PHONE_DISPLAY}. You'll also find our details at the bottom of every page.`,
      },
    ],
  },
];

const GuideContent = () => (
  <Tabs defaultValue={guideTabs[0].value}>
    <TabsList className="grid h-11 w-full grid-cols-2 rounded-full border border-white/70 bg-white/50 p-1">
      {guideTabs.map((tab) => (
        <TabsTrigger key={tab.value} value={tab.value} className="rounded-full">
          {tab.label}
        </TabsTrigger>
      ))}
    </TabsList>
    {guideTabs.map((tab) => (
      <TabsContent key={tab.value} value={tab.value} className="mt-5">
        <ul className="space-y-4">
          {tab.items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary text-gold">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-medium text-foreground">{title}</h3>
                <p className="mt-0.5 text-sm leading-normal text-foreground/75">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </TabsContent>
    ))}
  </Tabs>
);

const sitemapEntries = [
  { to: "/", icon: Home, title: "Home" },
  { to: "/islamic-insights", icon: BookOpen, title: "Islamic Insights" },
  { to: "/audio-library", icon: Headphones, title: "Audio Library" },
  { to: "/notices", icon: Bell, title: "Notices" },
  { to: "/welfare-projects", icon: Heart, title: "Welfare Projects" },
];

const SitemapContent = ({ onNavigate }: { onNavigate: () => void }) => (
  <ul className="divide-y divide-white/70 overflow-hidden rounded-xl border border-white/70 bg-white/40">
    {sitemapEntries.map(({ to, icon: Icon, title }) => (
      <li key={to}>
        <Link
          to={to}
          onClick={onNavigate}
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-gold/5 hover:text-gold-deep focus-visible:bg-gold/5 focus-visible:outline-none"
        >
          <Icon className="h-4 w-4 flex-shrink-0 text-gold-deep" aria-hidden="true" />
          {title}
        </Link>
      </li>
    ))}
  </ul>
);

const modalMeta: Record<FooterModalType, { eyebrow: string; title: string; description: string }> = {
  about: {
    eyebrow: "Al Kaḥaf Publications",
    title: "About Us",
    description: "Who we are and what we do.",
  },
  guide: {
    eyebrow: "Getting around",
    title: "Site Guide",
    description: "How to read, listen and take part.",
  },
  sitemap: {
    eyebrow: "All pages",
    title: "Sitemap",
    description: "Every page on the site.",
  },
};

const FooterModals = ({ modalType, onClose }: FooterModalsProps) => {
  const meta = modalType ? modalMeta[modalType] : null;

  return (
    <Dialog open={modalType !== null} onOpenChange={(open) => !open && onClose()}>
      {meta && (
        <DialogContent
          overlayClassName="bg-[hsl(214_50%_8%/0.45)]"
          className="w-[calc(100%-2rem)] max-w-lg gap-5 rounded-2xl border-white/60 bg-white/65 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_24px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-2xl backdrop-brightness-150 backdrop-saturate-150 sm:rounded-2xl sm:p-7"
        >
          <DialogHeader className="space-y-1.5 pr-6 text-left">
            <p className="eyebrow text-gold-deep">{meta.eyebrow}</p>
            <DialogTitle className="font-display text-2xl font-medium sm:text-3xl">{meta.title}</DialogTitle>
            <DialogDescription className="text-foreground/70">{meta.description}</DialogDescription>
          </DialogHeader>
          {modalType === "about" && <AboutContent />}
          {modalType === "guide" && <GuideContent />}
          {modalType === "sitemap" && <SitemapContent onNavigate={onClose} />}
        </DialogContent>
      )}
    </Dialog>
  );
};

export default FooterModals;
