import { useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download } from "lucide-react";
import ArticlesTab from "./ArticlesTab";
import PublicationsTab from "./PublicationsTab";
import PDFViewer from "./PDFViewer";
import { articles as articleData, publications as publicationData } from "@/data/siteContent";

const ArticlesPublications = () => {
  const [selectedPDF, setSelectedPDF] = useState<string | null>(null);
  const articles = useMemo(() => articleData, []);
  const publications = useMemo(() => publicationData, []);

  const handleViewPDF = (pdfPath: string) => {
    setSelectedPDF(pdfPath);
  };

  return (
    <section 
      id="articles" 
      className="py-20 bg-muted/30 border-b-[3px] border-border"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Islamic Insights
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enlightening minds with timeless wisdom
          </p>
        </div>
        
        <Tabs defaultValue="articles" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="articles" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Articles
            </TabsTrigger>
            <TabsTrigger value="publications" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Publications
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="articles" className="space-y-6">
            <ArticlesTab articles={articles} onViewPDF={handleViewPDF} />
          </TabsContent>
          
          <TabsContent value="publications" className="space-y-6">
            <PublicationsTab publications={publications} onViewPDF={handleViewPDF} />
          </TabsContent>
        </Tabs>

        <PDFViewer 
          pdfPath={selectedPDF}
          isOpen={!!selectedPDF}
          onClose={() => setSelectedPDF(null)}
        />
      </div>
    </section>
  );
};

export default ArticlesPublications;
