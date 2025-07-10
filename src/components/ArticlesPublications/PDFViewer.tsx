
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
      setViewerError(false);
      setLoading(true);
      setRetryCount(0);
    }
  }, [isOpen, pdfPath]);

  if (!pdfPath) return null;

  const handleDownload = async () => {
    try {
      console.log('Attempting to download PDF:', pdfPath);
      
      // First try to fetch the file to check if it exists
      const response = await fetch(pdfPath);
      if (!response.ok) {
        console.error('PDF file not found:', response.status);
        throw new Error(`PDF file not found: ${response.status}`);
      }

      // Create download link
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = pdfPath.split('/').pop() || 'document.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the object URL
      window.URL.revokeObjectURL(url);
      
      console.log('PDF download initiated successfully');
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback to opening in new tab
      handleOpenInNewTab();
    }
  };

  const handleOpenInNewTab = () => {
    try {
      console.log('Opening PDF in new tab:', pdfPath);
      const fullUrl = pdfPath.startsWith('http') ? pdfPath : `${window.location.origin}${pdfPath}`;
      window.open(fullUrl, '_blank', 'noopener,noreferrer');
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
    
    // Force iframe reload
    const iframe = document.querySelector('iframe[title="PDF Viewer"]') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  };

  // Create proper PDF URLs
  const fullPdfPath = pdfPath.startsWith('http') ? pdfPath : `${window.location.origin}${pdfPath}`;
  const googleDocsUrl = `https://docs.google.com/gview?url=${encodeURIComponent(fullPdfPath)}&embedded=true`;
  const directPdfUrl = `${pdfPath}#toolbar=1&navpanes=1&scrollbar=1&page=1&view=FitH`;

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
                src={directPdfUrl}
                className="w-full h-full border-none"
                title="PDF Viewer"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                style={{ minHeight: '500px' }}
                allow="fullscreen"
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-muted-foreground">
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
                The PDF cannot be displayed in this browser. This might be because the file doesn't exist or there's a browser compatibility issue.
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
              PDF Path: {pdfPath} {retryCount > 0 && `(Retry ${retryCount})`}
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleRetry}>
                <RefreshCw className="h-3 w-3 mr-1" />
                Retry
              </Button>
              <Button variant="ghost" size="sm" onClick={() => {
                const iframe = document.querySelector('iframe[title="PDF Viewer"]') as HTMLIFrameElement;
                if (iframe) {
                  console.log('Switching to Google Docs viewer');
                  iframe.src = googleDocsUrl;
                  setLoading(true);
                  setViewerError(false);
                }
              }}>
                Try Alternative Viewer
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFViewer;
