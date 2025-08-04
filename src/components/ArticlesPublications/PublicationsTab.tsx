
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Download, User } from "lucide-react";

interface Publication {
  id: number;
  title: string;
  author: string;
  description: string;
  pages: number;
  format: string;
  size: string;
  category: string;
  pdfFile: string;
}

interface PublicationsTabProps {
  publications: Publication[];
  onViewPDF: (pdfPath: string) => void;
}

const PublicationsTab = ({ publications }: PublicationsTabProps) => {
  const getCategoryBadgeColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Islamic Ethics': 'bg-orange-600 text-white',
      'Quran Studies': 'bg-green-600 text-white',
      'Fiqh': 'bg-rose-600 text-white',
      'Biography': 'bg-teal-600 text-white',
      'History': 'bg-amber-600 text-white',
      'Spirituality': 'bg-indigo-600 text-white',
      'Contemporary Issues': 'bg-slate-600 text-white'
    };
    return colors[category] || 'bg-gray-600 text-white';
  };

  const handleDownload = (pdfFile: string) => {
    // Ensure URL is properly encoded
    const encodedUrl = encodeURI(pdfFile);
    const link = document.createElement('a');
    link.href = encodedUrl;
    link.download = pdfFile.split('/').pop() || 'document.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePreview = (pdfFile: string) => {
    // Debug logging
    console.log('Original PDF URL:', pdfFile);
    const encodedUrl = encodeURI(pdfFile);
    console.log('Encoded PDF URL:', encodedUrl);
    window.open(encodedUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {publications.map((publication) => (
        <Card key={publication.id} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
          <CardContent className="p-6">
            <div className="mb-4">
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-2 ${getCategoryBadgeColor(publication.category)}`}>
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
              <span>{publication.format} • {publication.size}</span>
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => handlePreview(publication.pdfFile)}
              >
                <Eye className="h-3 w-3 mr-2" />
                Preview
              </Button>
              <Button 
                size="sm" 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                onClick={() => handleDownload(publication.pdfFile)}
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
