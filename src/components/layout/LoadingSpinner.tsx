/** Thin bar only: a full-page spinner used to replace the route and made every navigation jump. */
const LoadingSpinner = () => (
  <div className="fixed inset-x-0 top-0 z-[60] h-0.5 overflow-hidden" role="status">
    <div className="h-full w-1/3 animate-pulse bg-gold" aria-hidden="true" />
    <span className="sr-only">Loading Al Kaḥaf Publications…</span>
  </div>
);

export default LoadingSpinner;
