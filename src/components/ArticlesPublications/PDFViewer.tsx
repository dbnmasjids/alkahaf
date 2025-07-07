
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";

interface PDFViewerProps {
  pdfPath: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const PDFViewer = ({ pdfPath, isOpen, onClose }: PDFViewerProps) => {
  if (!pdfPath) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `/${pdfPath}`;
    link.download = pdfPath.split('/').pop() || 'document.pdf';
    link.click();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>PDF Viewer</DialogTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex-1 border rounded-lg overflow-hidden">
          <iframe 
            src={`/${pdfPath}`}
            className="w-full h-full"
            title="PDF Viewer"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFViewer;
