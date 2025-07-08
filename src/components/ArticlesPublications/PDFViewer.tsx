
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X, ExternalLink, AlertCircle } from "lucide-react";
import { useState } from "react";

interface PDFViewerProps {
  pdfPath: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const PDFViewer = ({ pdfPath, isOpen, onClose }: PDFViewerProps) => {
  const [viewerError, setViewerError] = useState(false);

  if (!pdfPath) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = pdfPath.split('/').pop() || 'document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenInNewTab = () => {
    window.open(pdfPath, '_blank');
  };

  const handleIframeLoad = () => {
    setViewerError(false);
  };

  const handleIframeError = () => {
    setViewerError(true);
  };

  // Create the proper iframe URL for PDF viewing
  const pdfViewerUrl = `${pdfPath}#toolbar=1&navpanes=1&scrollbar=1&page=1&view=FitH`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[85vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-poppins">PDF Viewer - {pdfPath.split('/').pop()}</DialogTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleOpenInNewTab}>
                <ExternalLink className="h-4 w-4 mr-2" />
                Open in New Tab
              </Button>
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
        
        <div className="flex-1 border rounded-lg overflow-hidden bg-gray-50 relative">
          {!viewerError ? (
            <>
              <iframe 
                src={pdfViewerUrl}
                className="w-full h-full border-none"
                title="PDF Viewer"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                style={{ minHeight: '500px' }}
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-muted-foreground">
                <p className="font-poppins">PDF Document Viewer</p>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-8">
              <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">Unable to Display PDF</h3>
              <p className="text-muted-foreground mb-6 text-center max-w-md font-poppins">
                The PDF cannot be displayed in this browser. You can download it or open it in a new tab to view the document.
              </p>
              <div className="flex gap-3">
                <Button onClick={handleOpenInNewTab} className="font-poppins">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open in New Tab
                </Button>
                <Button variant="outline" onClick={handleDownload} className="font-poppins">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex-shrink-0 pt-4 border-t">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p className="font-poppins">
              If the PDF doesn't load, try downloading it or opening in a new tab
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setViewerError(false)}>
                Retry
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFViewer;
