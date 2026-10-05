import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download } from "lucide-react";
import ArticlesTab from "./ArticlesTab";
import PublicationsTab from "./PublicationsTab";
import PDFViewer from "./PDFViewer";
import { articles, publications } from "@/data/siteContent";

const ArticlesPublications = () => {
  const [selectedPDF, setSelectedPDF] = useState<string | null>(null);

  const handleViewPDF = (pdfPath: string) => {
    setSelectedPDF(pdfPath);
  };

  return (
    <section id="articles">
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
    </section>
  );
};

export default ArticlesPublications;
