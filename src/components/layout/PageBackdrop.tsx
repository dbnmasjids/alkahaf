interface PageBackdropProps {
  tinted?: boolean;
  /** Slow zoom-out as the page opens. */
  cinematic?: boolean;
}

/** Fixed cave photo behind the page; place inside a `relative isolate` root. */
const PageBackdrop = ({ tinted = false, cinematic = false }: PageBackdropProps) => (
  <>
    <div
      className={`fixed inset-0 -z-10 bg-[hsl(214_50%_10%)] bg-[url('/images/backdrop-mobile.webp')] bg-cover bg-center md:bg-[url('/images/backdrop.webp')] ${
        cinematic ? "motion-safe:animate-ken-burns" : ""
      }`}
      aria-hidden="true"
    />
    {tinted && <div className="fixed inset-0 -z-10 bg-[hsl(214_50%_10%/0.6)]" aria-hidden="true" />}
  </>
);

export default PageBackdrop;
