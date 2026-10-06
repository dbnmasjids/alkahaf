import { Button } from "@/components/ui/button";
import { ExternalLink, User, FileText } from "lucide-react";
import type { Publication } from "@/data/siteContent";
import { openFileInNewTab } from "@/lib/files";
import DownloadButton from "@/components/shared/DownloadButton";
import ContentCard from "./ContentCard";

interface PublicationsTabProps {
  publications: Publication[];
}

const fileDetails = ({ pages, size }: Publication) => [pages && `${pages} pages`, size].filter(Boolean).join(" · ");

const PublicationsTab = ({ publications }: PublicationsTabProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {publications.map((publication) => {
        const details = fileDetails(publication);
        return (
          <ContentCard
            key={publication.id}
            index={publication.id - 1}
            category={publication.category}
            title={publication.title}
            description={publication.description}
            meta={
              <>
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  {publication.author}
                </span>
                {details && (
                  <span className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" />
                    {details}
                  </span>
                )}
              </>
            }
            actions={
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl border-foreground/15 bg-white/70 hover:border-gold/50 hover:bg-white"
                  onClick={() => openFileInNewTab(publication.pdfFile)}
                  aria-label={`Preview ${publication.title} (opens in a new tab)`}
                >
                  <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                  Preview
                </Button>
                <DownloadButton
                  file={publication.pdfFile}
                  className="flex-1 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                  iconClassName="text-gold"
                  aria-label={`Download ${publication.title}`}
                />
              </div>
            }
          />
        );
      })}
    </div>
  );
};

export default PublicationsTab;
