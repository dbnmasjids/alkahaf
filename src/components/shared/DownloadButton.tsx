import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { downloadFile } from "@/lib/files";

interface DownloadButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  file: string;
  label?: string;
  iconClassName?: string;
}

/** B2 files are fetched in full before saving, which takes a few seconds for large PDFs and audio. */
const DownloadButton = ({ file, label = "Download", iconClassName, disabled, ...props }: DownloadButtonProps) => {
  const [pending, setPending] = useState(false);

  const download = async () => {
    setPending(true);
    try {
      await downloadFile(file);
    } finally {
      setPending(false);
    }
  };

  return (
    <Button {...props} onClick={() => void download()} disabled={disabled || pending} aria-busy={pending}>
      {pending ? (
        <Loader2 className={`mr-2 h-4 w-4 animate-spin ${iconClassName ?? ""}`} aria-hidden="true" />
      ) : (
        <Download className={`mr-2 h-4 w-4 ${iconClassName ?? ""}`} aria-hidden="true" />
      )}
      {pending ? "Downloading…" : label}
    </Button>
  );
};

export default DownloadButton;
