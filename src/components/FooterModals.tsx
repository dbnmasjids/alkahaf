
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useRef } from "react";

interface FooterModalsProps {
  modalType: string | null;
  onClose: () => void;
}

const FooterModals = ({ modalType, onClose }: FooterModalsProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus management - focus close button when modal opens
  useEffect(() => {
    if (modalType && closeButtonRef.current) {
      // Small delay to ensure modal is fully rendered
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [modalType]);

  const getModalContent = () => {
    switch (modalType) {
      case "privacy":
        return {
          title: "Privacy Policy",
          content: (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Information We Collect</h3>
              <p className="text-sm text-muted-foreground">
                We collect information you provide directly to us, such as when you subscribe to our newsletter, 
                download publications, or contact us through our website.
              </p>
              
              <h3 className="text-lg font-semibold">How We Use Your Information</h3>
              <p className="text-sm text-muted-foreground">
                We use the information we collect to provide, maintain, and improve our services, 
                send you updates about our publications, and respond to your inquiries.
              </p>
              
              <h3 className="text-lg font-semibold">Information Sharing</h3>
              <p className="text-sm text-muted-foreground">
                We do not sell, trade, or otherwise transfer your personal information to third parties 
                without your consent, except as described in this policy.
              </p>
              
              <h3 className="text-lg font-semibold">Contact Us</h3>
              <p className="text-sm text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact us at 
                alkahafpublications@gmail.com
              </p>
            </div>
          )
        };
      
      case "terms":
        return {
          title: "Terms of Service",
          content: (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Acceptance of Terms</h3>
              <p className="text-sm text-muted-foreground">
                By accessing and using Al Kaḥaf Publications website, you accept and agree to be bound 
                by the terms and provision of this agreement.
              </p>
              
              <h3 className="text-lg font-semibold">Use License</h3>
              <p className="text-sm text-muted-foreground">
                Permission is granted to temporarily download one copy of the materials on Al Kaḥaf Publications 
                website for personal, non-commercial transitory viewing only.
              </p>
              
              <h3 className="text-lg font-semibold">Disclaimer</h3>
              <p className="text-sm text-muted-foreground">
                The materials on Al Kaḥaf Publications website are provided on an 'as is' basis. 
                Al Kaḥaf Publications makes no warranties, expressed or implied.
              </p>
              
              <h3 className="text-lg font-semibold">Limitations</h3>
              <p className="text-sm text-muted-foreground">
                In no event shall Al Kaḥaf Publications be liable for any damages arising out of the use 
                or inability to use the materials on its website.
              </p>
            </div>
          )
        };
      
      case "sitemap":
        return {
          title: "Sitemap",
          content: (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Main Sections</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Home - Main landing page</li>
                <li>• Articles - Islamic articles and insights</li>
                <li>• Publications - Downloadable Islamic books and materials</li>
                <li>• Audio - Islamic lectures and recitations</li>
                <li>• Notices - Important announcements</li>
                <li>• Welfare - Community welfare initiatives</li>
                <li>• Newsletter - Subscribe for updates</li>
                <li>• About - Information about Al Kaḥaf Publications</li>
                <li>• Contact - Get in touch with us</li>
              </ul>
              
              <h3 className="text-lg font-semibold">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• PDF Downloads</li>
                <li>• Audio Streaming</li>
                <li>• Newsletter Subscription</li>
                <li>• Contact Form</li>
              </ul>
              
              <h3 className="text-lg font-semibold">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Privacy Policy</li>
                <li>• Terms of Service</li>
                <li>• Copyright Information</li>
              </ul>
            </div>
          )
        };
      
      default:
        return null;
    }
  };

  const content = getModalContent();
  
  if (!content) return null;

  return (
    <Dialog open={!!modalType} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-2xl max-h-[80vh]"
        aria-describedby="modal-description"
      >
        <DialogHeader>
          <DialogTitle className="font-poppins">{content.title}</DialogTitle>
          <p id="modal-description" className="sr-only">
            Press Escape to close this dialog
          </p>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          {content.content}
        </ScrollArea>
        <div className="flex justify-end mt-4">
          <Button 
            ref={closeButtonRef}
            onClick={onClose} 
            variant="outline"
            aria-label="Close dialog"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FooterModals;
