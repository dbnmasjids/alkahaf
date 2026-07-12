import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

const NewsletterSection = () => {
  return (
    <section className="py-20 bg-gradient-hero border-b-[3px] border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Mail className="h-16 w-16 text-white/80 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sf-pro">
              Stay Connected
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join our newsletter to receive the latest articles, audio content, and updates from Al Kahaf Publications.
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder-white/60 focus:bg-white/20 transition-colors duration-200"
              />
              <Button 
                className="bg-gradient-accent hover:scale-105 transition-transform duration-200 whitespace-nowrap"
              >
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-white/70 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-white/80">
            <div>
              <h3 className="font-semibold mb-2">Weekly Articles</h3>
              <p className="text-sm">Fresh Islamic content every week</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Event Updates</h3>
              <p className="text-sm">Stay informed about our programs</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Community News</h3>
              <p className="text-sm">Updates from our welfare projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
