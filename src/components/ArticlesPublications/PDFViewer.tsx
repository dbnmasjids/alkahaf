
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X, ExternalLink } from "lucide-react";

interface PDFViewerProps {
  pdfPath: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const PDFViewer = ({ pdfPath, isOpen, onClose }: PDFViewerProps) => {
  if (!pdfPath) return null;
  const encodedPath = encodeURI(pdfPath);
  const fileName = pdfPath.split('/').pop() || 'document.pdf';

  const handleDownload = () => {
    try {
      const link = document.createElement('a');
      link.href = encodedPath;
      link.download = fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const handleOpenInNewTab = () => {
    try {
      window.open(encodedPath, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Failed to open PDF:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-poppins">
              PDF Actions - {fileName}
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="flex flex-col gap-4 py-6">
          <Button onClick={handleOpenInNewTab} className="w-full font-poppins">
            <ExternalLink className="h-4 w-4 mr-2" />
            Open PDF in New Tab
          </Button>
          
          <Button variant="outline" onClick={handleDownload} className="w-full font-poppins">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFViewer;
