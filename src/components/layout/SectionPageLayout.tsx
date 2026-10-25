import { ArrowLeft, type LucideIcon } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { MouseEvent, ReactNode } from "react";
import PageBackdrop from "./PageBackdrop";
import { sections } from "@/data/sections";
import { goldGlowButton } from "@/lib/styles";
import { getOrigin } from "@/lib/navMemory";
import { usePageMeta } from "@/hooks/usePageMeta";
import { cn } from "@/lib/utils";
import { prefetchOnIntent } from "@/lib/prefetch";

interface SectionPageLayoutProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  /** Search-result and link-preview summary for this page. */
  description?: string;
  iconClassName: string;
  /** Wrap the content in a light frosted panel; turn off for content already styled for the photo. */
  framed?: boolean;
  children: ReactNode;
}

const SectionPageLayout = ({ icon: Icon, title, subtitle, description, iconClassName, framed = true, children }: SectionPageLayoutProps) => {
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  usePageMeta({ title, description });

  /** Opened straight from the homepage: step back to the exact spot. Otherwise open home fresh. */
  const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
    if (getOrigin(key) !== "/") return;
    event.preventDefault();
    navigate(-1);
  };

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative isolate min-h-screen">
      <PageBackdrop tinted />

      <main id="main" className="container mx-auto px-4 pt-6 pb-28 md:pt-10">
        <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_16px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl md:mb-8 md:p-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl shadow-md md:h-12 md:w-12 ${iconClassName}`}>
              <Icon className="h-5 w-5 text-white md:h-6 md:w-6" />
            </div>
            <div className="[text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
              <h1 className="text-xl font-bold text-white md:text-3xl">{title}</h1>
              <p className="text-xs font-medium text-gold md:text-sm">{subtitle}</p>
            </div>
          </div>

          <nav aria-label="Sections" className="lg:ml-auto">
            <ul className="grid grid-cols-4 gap-1 rounded-2xl border border-white/10 bg-black/20 p-1 sm:rounded-full">
              {sections.map(({ name, to, icon: SectionIcon }) => {
                const active = pathname === to;
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      aria-current={active ? "page" : undefined}
                      onClick={active ? scrollToTop : undefined}
                      {...prefetchOnIntent(to)}
                      className={cn(
                        "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm",
                        active
                          ? "bg-gold text-[hsl(215_32%_14%)] shadow-[0_0_14px_hsl(38_70%_55%/0.35)]"
                          : "text-white/75 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <SectionIcon className="h-4 w-4" aria-hidden="true" />
                      {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>

        {framed ? (
          <div className="rounded-2xl border border-white/40 bg-white/45 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),0_16px_40px_-16px_rgba(0,0,0,0.5)] backdrop-blur-md backdrop-brightness-125 sm:p-6 md:rounded-3xl md:p-10 md:backdrop-blur-xl md:backdrop-saturate-150">
            {children}
          </div>
        ) : (
          children
        )}
      </main>

      <Link
        to="/"
        onClick={handleBack}
        aria-label="Back to home"
        title="Back to home"
        className={`fixed bottom-8 left-8 z-50 flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${goldGlowButton}`}
      >
        <ArrowLeft className="h-5 w-5" />
      </Link>
    </div>
  );
};

export default SectionPageLayout;
