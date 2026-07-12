
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Download, User } from "lucide-react";
import { downloadFile, getCategoryBadgeClass } from "@/data/contentHelpers";
import type { Publication } from "@/data/siteContent";

interface PublicationsTabProps {
  publications: Publication[];
  onViewPDF: (pdfPath: string) => void;
}

const PublicationsTab = ({ publications, onViewPDF }: PublicationsTabProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {publications.map((publication) => (
        <Card key={publication.id} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
          <CardContent className="p-6">
            <div className="mb-4">
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-2 ${getCategoryBadgeClass(publication.category)}`}>
                {publication.category}
              </span>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {publication.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {publication.description}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                <User className="h-3 w-3" />
                <span>{publication.author}</span>
              </div>
            </div>
            
            <div className="flex justify-between text-xs text-muted-foreground mb-4">
              <span>{publication.pages} pages</span>
              <span>{publication.format} / {publication.size}</span>
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => onViewPDF(publication.pdfFile)}
              >
                <Eye className="h-3 w-3 mr-2" />
                Preview
              </Button>
              <Button 
                size="sm" 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                onClick={() => downloadFile(publication.pdfFile)}
              >
                <Download className="h-3 w-3 mr-2" />
                Download
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PublicationsTab;
