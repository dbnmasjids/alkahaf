import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <article className="text-center max-w-md">
        <div className="mb-6">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden="true">
            <span className="text-4xl font-bold text-muted-foreground">404</span>
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-foreground">Page Not Found</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          aria-label="Return to home page"
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          Return to Home
        </Link>
      </article>
    </main>
  );
};

export default NotFound;
