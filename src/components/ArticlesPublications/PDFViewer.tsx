
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X, ExternalLink } from "lucide-react";
import { downloadFile, getFileNameFromPath, openFileInNewTab } from "@/data/contentHelpers";
import { useEffect, useRef } from "react";

interface PDFViewerProps {
  pdfPath: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const PDFViewer = ({ pdfPath, isOpen, onClose }: PDFViewerProps) => {
  const openButtonRef = useRef<HTMLButtonElement>(null);

  // Focus management - focus first action button when modal opens
  useEffect(() => {
    if (isOpen && openButtonRef.current) {
      const timer = setTimeout(() => {
        openButtonRef.current?.focus();
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!pdfPath) return null;
  const fileName = getFileNameFromPath(pdfPath);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-md"
        aria-describedby="pdf-viewer-description"
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-poppins">
              PDF Actions - {fileName}
            </DialogTitle>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <p id="pdf-viewer-description" className="sr-only">
            Choose an action for this PDF. Press Escape to close.
          </p>
        </DialogHeader>
        
        <div className="flex flex-col gap-4 py-6">
          <Button 
            ref={openButtonRef}
            onClick={() => openFileInNewTab(pdfPath)} 
            className="w-full font-poppins"
            aria-label={`Open ${fileName} in new tab`}
          >
            <ExternalLink className="h-4 w-4 mr-2" aria-hidden="true" />
            Open PDF in New Tab
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => downloadFile(pdfPath)} 
            className="w-full font-poppins"
            aria-label={`Download ${fileName}`}
          >
            <Download className="h-4 w-4 mr-2" aria-hidden="true" />
            Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFViewer;
