const LoadingSpinner = () => (
  <div className="flex min-h-screen items-center justify-center bg-[hsl(214_50%_10%)]" role="status">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-gold border-t-transparent" aria-hidden="true" />
    <span className="sr-only">Loading Al Kahaf Publications…</span>
  </div>
);

export default LoadingSpinner;
