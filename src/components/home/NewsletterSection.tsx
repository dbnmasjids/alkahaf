import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, FormEvent } from "react";
import { CONTACT_EMAIL } from "@/data/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  /** No mailing-list backend yet, so the request is sent to us from the visitor's own email app. */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const address = email.trim();
    if (!EMAIL_PATTERN.test(address)) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    const subject = encodeURIComponent("Newsletter subscription");
    const body = encodeURIComponent(`Please add ${address} to the Al Kahaf Publications newsletter.`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setStatus("success");
    setMessage("Your email app should now be open. Just press send to finish subscribing.");
    setEmail("");
  };

  return (
    <section data-nav-theme="dark" className="py-24 md:py-28 bg-[hsl(212_50%_14%/0.72)] backdrop-blur-md md:backdrop-blur-2xl md:backdrop-saturate-150">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-10">
            <p className="eyebrow mb-5 text-gold">Newsletter</p>
            <h2 className="text-4xl md:text-5xl font-medium text-white mb-5">
              Stay Connected
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              Join our newsletter to receive the latest articles, audio content, and updates from Al Kahaf Publications.
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address for newsletter"
                aria-describedby={message ? "newsletter-message" : undefined}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20 transition-colors duration-200"
              />
              <Button type="submit" variant="gold" className="whitespace-nowrap">
                Subscribe
              </Button>
            </form>
            
            {message && (
              <p 
                id="newsletter-message"
                className={`text-sm mt-4 ${status === "error" ? "text-red-300" : "text-green-300"}`}
                role={status === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {message}
              </p>
            )}
            
            {!message && (
              <p className="text-sm text-white/70 mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            )}
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-10 text-white/75">
            <div>
              <h3 className="text-lg font-medium text-white mb-2">Weekly Articles</h3>
              <p className="text-sm">Fresh Islamic content every week</p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">Event Updates</h3>
              <p className="text-sm">Stay informed about our programs</p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">Community News</h3>
              <p className="text-sm">Updates from our welfare projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
