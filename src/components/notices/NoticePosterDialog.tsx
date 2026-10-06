import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Notice } from "@/data/siteContent";

interface NoticePosterDialogProps {
  notice: Notice | null;
  onClose: () => void;
}

const NoticePosterDialog = ({ notice, onClose }: NoticePosterDialogProps) => (
  <Dialog open={notice !== null} onOpenChange={(open) => !open && onClose()}>
    <DialogContent className="max-w-3xl border-none bg-transparent p-0 shadow-none">
      {notice && (
        <>
          <DialogTitle className="sr-only">{notice.title}</DialogTitle>
          <DialogDescription className="sr-only">{notice.description ?? `${notice.title} poster`}</DialogDescription>
          <img src={notice.poster_url} alt={`${notice.title} poster`} className="max-h-[90vh] w-full rounded-lg object-contain" />
        </>
      )}
    </DialogContent>
  </Dialog>
);

export default NoticePosterDialog;
