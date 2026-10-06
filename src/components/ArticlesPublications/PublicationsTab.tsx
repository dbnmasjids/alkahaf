import { Button } from "@/components/ui/button";
import { Eye, Download, User, FileText } from "lucide-react";
import { downloadFile } from "@/data/contentHelpers";
import type { Publication } from "@/data/siteContent";
import ContentCard from "./ContentCard";

interface PublicationsTabProps {
  publications: Publication[];
  onViewPDF: (pdfPath: string) => void;
}

const fileDetails = ({ pages, size }: Publication) => [pages && `${pages} pages`, size].filter(Boolean).join(" · ");

const PublicationsTab = ({ publications, onViewPDF }: PublicationsTabProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {publications.map((publication, index) => (
        <ContentCard
          key={publication.id}
          index={index}
          category={publication.category}
          title={publication.title}
          description={publication.description}
          meta={
            <>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {publication.author}
              </span>
              {fileDetails(publication) && (
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" />
                  {fileDetails(publication)}
                </span>
              )}
            </>
          }
          actions={
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 rounded-xl border-foreground/15 bg-white/70 hover:border-gold/50 hover:bg-white"
                onClick={() => onViewPDF(publication.pdfFile)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </Button>
              <Button
                className="flex-1 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => downloadFile(publication.pdfFile)}
              >
                <Download className="mr-2 h-4 w-4 text-gold" />
                Download
              </Button>
            </div>
          }
        />
      ))}
    </div>
  );
};

export default PublicationsTab;
