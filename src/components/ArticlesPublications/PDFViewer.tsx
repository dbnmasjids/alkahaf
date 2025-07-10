
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X, ExternalLink, AlertCircle, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

interface PDFViewerProps {
  pdfPath: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const PDFViewer = ({ pdfPath, isOpen, onClose }: PDFViewerProps) => {
  const [viewerError, setViewerError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (isOpen && pdfPath) {
      console.log('PDF Viewer opened with path:', pdfPath);
      setViewerError(false);
      setLoading(true);
      setRetryCount(0);
    }
  }, [isOpen, pdfPath]);

  if (!pdfPath) return null;

  const handleDownload = async () => {
    try {
      console.log('Attempting to download PDF:', pdfPath);
      
      // Create a temporary anchor element for download
      const link = document.createElement('a');
      link.href = pdfPath;
      link.download = pdfPath.split('/').pop() || 'document.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log('PDF download initiated successfully');
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open in new tab for manual download
      handleOpenInNewTab();
    }
  };

  const handleOpenInNewTab = () => {
    try {
      console.log('Opening PDF in new tab:', pdfPath);
      const fullUrl = pdfPath.startsWith('http') ? pdfPath : `${window.location.origin}${pdfPath}`;
      console.log('Full URL:', fullUrl);
      
      // Open in new window/tab
      const newWindow = window.open(fullUrl, '_blank', 'noopener,noreferrer');
      
      // Check if popup was blocked
      if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
        console.warn('Popup blocked, trying alternative method');
        // Alternative method if popup is blocked
        const link = document.createElement('a');
        link.href = fullUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.click();
      }
    } catch (error) {
      console.error('Failed to open PDF in new tab:', error);
    }
  };

  const handleIframeLoad = () => {
    console.log('PDF iframe loaded successfully');
    setViewerError(false);
    setLoading(false);
  };

  const handleIframeError = () => {
    console.error('PDF iframe failed to load');
    setViewerError(true);
    setLoading(false);
  };

  const handleRetry = () => {
    console.log('Retrying PDF load, attempt:', retryCount + 1);
    setRetryCount(prev => prev + 1);
    setViewerError(false);
    setLoading(true);
    
    // Force iframe reload by changing src
    const iframe = document.querySelector('iframe[title="PDF Viewer"]') as HTMLIFrameElement;
    if (iframe) {
      const originalSrc = iframe.src;
      iframe.src = '';
      setTimeout(() => {
        iframe.src = originalSrc + (originalSrc.includes('?') ? '&' : '?') + 'v=' + Date.now();
      }, 100);
    }
  };

  // Create proper PDF URL with cache busting and viewer parameters
  const fullPdfPath = pdfPath.startsWith('http') ? pdfPath : `${window.location.origin}${pdfPath}`;
  const pdfViewerUrl = `${fullPdfPath}#toolbar=1&navpanes=1&scrollbar=1&page=1&view=FitH&zoom=page-width`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[85vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-poppins">
              PDF Viewer - {pdfPath.split('/').pop()}
            </DialogTitle>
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
          {loading && !viewerError && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-20">
              <div className="flex flex-col items-center gap-3">
                <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground font-poppins">Loading PDF...</p>
              </div>
            </div>
          )}
          
          {!viewerError ? (
            <>
              <iframe 
                src={pdfViewerUrl}
                className="w-full h-full border-none"
                title="PDF Viewer"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                style={{ minHeight: '500px' }}
                allow="fullscreen"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-muted-foreground z-10">
                <p className="font-poppins">PDF Document Viewer</p>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-8">
              <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">
                Unable to Display PDF
              </h3>
              <p className="text-muted-foreground mb-6 text-center max-w-md font-poppins">
                The PDF cannot be displayed in this viewer. You can still download it or open it in a new tab.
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
              PDF: {pdfPath.split('/').pop()} {retryCount > 0 && `(Retry ${retryCount})`}
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleRetry}>
                <RefreshCw className="h-3 w-3 mr-1" />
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
