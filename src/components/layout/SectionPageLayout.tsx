import { ArrowLeft, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import PageBackdrop from "./PageBackdrop";
import { goldGlowButton } from "@/lib/styles";

interface SectionPageLayoutProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  iconClassName: string;
  /** Wrap the content in a light frosted panel; turn off for content already styled for the photo. */
  framed?: boolean;
  children: ReactNode;
}

const SectionPageLayout = ({ icon: Icon, title, subtitle, iconClassName, framed = true, children }: SectionPageLayoutProps) => {
  return (
    <div className="relative isolate min-h-screen">
      <PageBackdrop tinted />

      <div className="container mx-auto px-4 pt-6 pb-28 md:pt-10">
        <header className="mb-6 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_16px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl md:mb-8 md:p-6">
          <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl shadow-md md:h-12 md:w-12 ${iconClassName}`}>
            <Icon className="h-5 w-5 text-white md:h-6 md:w-6" />
          </div>
          <div className="[text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
            <h1 className="text-xl font-bold text-white md:text-3xl">{title}</h1>
            <p className="text-xs font-medium text-gold md:text-sm">{subtitle}</p>
          </div>
        </header>

        {framed ? (
          <div className="rounded-2xl border border-white/40 bg-white/45 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),0_16px_40px_-16px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-brightness-125 backdrop-saturate-150 sm:p-6 md:rounded-3xl md:p-10">
            {children}
          </div>
        ) : (
          children
        )}
      </div>

      <Link
        to="/"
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
