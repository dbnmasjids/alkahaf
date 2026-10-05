import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { goldGlowButton } from "@/lib/styles";

const NotFound = () => (
  <main className="relative isolate flex min-h-screen items-center supports-[min-height:100svh]:min-h-svh justify-center px-4">
    <PageBackdrop tinted />
    <article className="max-w-md rounded-2xl border border-white/15 bg-white/[0.06] p-8 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_16px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl md:p-10">
      <p className="font-display text-6xl font-medium text-gold">404</p>
      <h1 className="mt-4 text-3xl font-medium text-white">Page Not Found</h1>
      <p className="mt-3 text-white/75">Sorry, we couldn't find the page you're looking for.</p>
      <Link
        to="/"
        className={`mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${goldGlowButton}`}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>
    </article>
  </main>
);

export default NotFound;
