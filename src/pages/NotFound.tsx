import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { sections } from "@/data/sections";
import { goldGlowButton } from "@/lib/styles";
import { prefetchOnIntent } from "@/lib/prefetch";

const TITLE = "Page not found – Al Kaḥaf Publications";

/** The host serves index.html for every path, so search engines are told not to index this page instead of seeing a 404 status. */
const useNotFoundMeta = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    document.title = TITLE;
    robots?.setAttribute("content", "noindex, follow");
    document.head.querySelector('link[rel="canonical"]')?.remove();
    return () => {
      document.title = previousTitle;
      if (robots && previousRobots) robots.setAttribute("content", previousRobots);
    };
  }, []);
};

const NotFound = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const canGoBack = Boolean((window.history.state as { idx?: number } | null)?.idx);
  useNotFoundMeta();

  return (
    <main id="main" className="relative isolate flex min-h-screen items-center justify-center px-4 py-16 supports-[min-height:100svh]:min-h-svh">
      <PageBackdrop tinted />
      <article className="w-full max-w-lg rounded-3xl border border-white/15 bg-white/[0.06] p-7 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_24px_60px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-10 md:backdrop-blur-xl">
        <p className="eyebrow text-gold/90">Error 404</p>
        <p className="mt-3 font-display text-7xl font-medium leading-none text-gold [text-shadow:0_0_32px_hsl(38_70%_55%/0.35)] sm:text-8xl">404</p>
        <div className="mx-auto mt-5 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
        </div>
        <h1 className="mt-5 text-2xl font-medium text-white sm:text-3xl">Page not found</h1>
        <p className="mt-3 text-sm text-white/75 sm:text-base">
          We couldn't find{" "}
          <code className="break-all rounded-md bg-black/30 px-1.5 py-0.5 font-mono text-[0.85em] text-white/90">{pathname}</code>.
          The link may be old or mistyped.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className={`inline-flex h-11 items-center gap-2 px-6 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${goldGlowButton}`}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          {canGoBack && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Go back
            </button>
          )}
        </div>

        <nav aria-label="Sections" className="mt-8 border-t border-white/10 pt-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">Or explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {sections.map(({ name, to, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  {...prefetchOnIntent(to)}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-xs font-medium text-white/80 transition-colors hover:border-gold/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </main>
  );
};

export default NotFound;
