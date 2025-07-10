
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
  const [fileExists, setFileExists] = useState(false);

  useEffect(() => {
    if (isOpen && pdfPath) {
      console.log('PDF Viewer opened with path:', pdfPath);
      checkFileExists();
    }
  }, [isOpen, pdfPath]);

  const checkFileExists = async () => {
    if (!pdfPath) return;
    
    setLoading(true);
    setViewerError(false);
    
    try {
      // Clean up the path - remove any URL encoding issues
      const cleanPath = pdfPath.startsWith('/') ? pdfPath : `/${pdfPath}`;
      const fullUrl = `${window.location.origin}${cleanPath}`;
      
      console.log('Checking file at:', fullUrl);
      
      const response = await fetch(fullUrl, { method: 'HEAD' });
      const exists = response.ok;
      
      console.log('File exists:', exists, 'Status:', response.status);
      setFileExists(exists);
      
      if (!exists) {
        setViewerError(true);
      }
    } catch (error) {
      console.error('Error checking file:', error);
      setFileExists(false);
      setViewerError(true);
    } finally {
      setLoading(false);
    }
  };

  if (!pdfPath) return null;

  const getCleanPdfUrl = () => {
    const cleanPath = pdfPath.startsWith('/') ? pdfPath : `/${pdfPath}`;
    return `${window.location.origin}${cleanPath}`;
  };

  const handleDownload = () => {
    try {
      const pdfUrl = getCleanPdfUrl();
      console.log('Downloading PDF from:', pdfUrl);
      
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = pdfPath.split('/').pop()?.replace(/\s+/g, '_') || 'document.pdf';
      link.click();
      
      console.log('Download initiated');
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const handleOpenInNewTab = () => {
    try {
      const pdfUrl = getCleanPdfUrl();
      console.log('Opening PDF in new tab:', pdfUrl);
      
      const newWindow = window.open(pdfUrl, '_blank', 'noopener,noreferrer');
      
      if (!newWindow) {
        console.warn('Popup blocked, trying alternative method');
        window.location.href = pdfUrl;
      }
    } catch (error) {
      console.error('Failed to open PDF:', error);
    }
  };

  const handleIframeLoad = () => {
    console.log('PDF iframe loaded');
    setLoading(false);
    setViewerError(false);
  };

  const handleIframeError = () => {
    console.error('PDF iframe error');
    setLoading(false);
    setViewerError(true);
  };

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
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-20">
              <div className="flex flex-col items-center gap-3">
                <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground font-poppins">Loading PDF...</p>
              </div>
            </div>
          )}
          
          {!loading && !viewerError && fileExists && (
            <iframe 
              src={`${getCleanPdfUrl()}#toolbar=1&navpanes=1&scrollbar=1`}
              className="w-full h-full border-none"
              title="PDF Viewer"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
            />
          )}
          
          {!loading && (viewerError || !fileExists) && (
            <div className="flex flex-col items-center justify-center h-full p-8">
              <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">
                PDF Not Available
              </h3>
              <p className="text-muted-foreground mb-6 text-center max-w-md font-poppins">
                The PDF file could not be loaded. It may not exist or there may be a server issue.
              </p>
              <div className="flex gap-3">
                <Button onClick={handleOpenInNewTab} className="font-poppins">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Try Opening Directly
                </Button>
                <Button variant="outline" onClick={checkFileExists} className="font-poppins">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PDFViewer;
