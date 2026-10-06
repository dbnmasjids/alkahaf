import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { openFileInNewTab } from "@/lib/files";
import DownloadButton from "@/components/shared/DownloadButton";

export interface PdfDocument {
  title: string;
  pdfFile: string;
}

interface PDFViewerProps {
  pdf: PdfDocument | null;
  onClose: () => void;
}

const PDFViewer = ({ pdf, onClose }: PDFViewerProps) => (
  <Dialog open={pdf !== null} onOpenChange={(open) => !open && onClose()}>
    {pdf && (
      <DialogContent
        overlayClassName="bg-[hsl(214_50%_8%/0.45)]"
        className="w-[calc(100%-2rem)] max-w-md gap-2 rounded-2xl border-white/60 bg-white/65 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_24px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-2xl backdrop-brightness-150 backdrop-saturate-150 sm:rounded-2xl sm:p-7"
      >
        <DialogHeader className="space-y-1.5 pr-6 text-left">
          <p className="eyebrow text-gold-deep">PDF</p>
          <DialogTitle className="font-display text-2xl font-medium leading-snug">{pdf.title}</DialogTitle>
          <DialogDescription className="text-foreground/70">Read it in your browser or save it to your device.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 pt-4">
          <Button onClick={() => openFileInNewTab(pdf.pdfFile)} className="h-11 w-full rounded-full">
            <ExternalLink className="mr-2 h-4 w-4 text-gold" aria-hidden="true" />
            Open PDF in New Tab
          </Button>
          <DownloadButton
            file={pdf.pdfFile}
            label="Download PDF"
            variant="outline"
            className="h-11 w-full rounded-full border-white/80 bg-white/50 hover:border-gold/50 hover:bg-white/80"
            iconClassName="text-gold-deep"
          />
        </div>
      </DialogContent>
    )}
  </Dialog>
);

export default PDFViewer;
