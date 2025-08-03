
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download } from "lucide-react";
import ArticlesTab from "./ArticlesTab";
import PublicationsTab from "./PublicationsTab";
import PDFViewer from "./PDFViewer";
import InsightsControlPanel from "../InsightsControlPanel";
import { initialArticles, initialPublications } from "./articlesData";
import { useDisplayMode } from "@/hooks/useDisplayMode";

const ArticlesPublications = () => {
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
  const [articles, setArticles] = useState(initialArticles);
  const [publications, setPublications] = useState(initialPublications);
  const [selectedPDF, setSelectedPDF] = useState<string | null>(null);
  const { displayModes, updateDisplayMode } = useDisplayMode();

  const handleAddContent = (contentData) => {
    if (contentData.type === "article") {
      const newArticle = {
        id: articles.length + 1,
        title: contentData.title,
        author: contentData.author,
        excerpt: contentData.description,
        readTime: "5 min read",
        category: contentData.category,
        publishDate: new Date().toISOString().split('T')[0],
        pdfFile: contentData.pdfFile?.name || ""
      };
      setArticles([...articles, newArticle]);
    } else {
      const newPublication = {
        id: publications.length + 1,
        title: contentData.title,
        author: contentData.author,
        description: contentData.description,
        pages: parseInt(contentData.pages) || 0,
        format: "PDF",
        size: contentData.size,
        category: contentData.category,
        pdfFile: contentData.pdfFile?.name || ""
      };
      setPublications([...publications, newPublication]);
    }
  };

  const handleViewPDF = (pdfPath: string) => {
    setSelectedPDF(pdfPath);
  };

  return (
    <section 
      id="articles" 
      className="py-20 bg-muted/30 border-b-[3px] border-border cursor-pointer"
      onDoubleClick={() => setIsControlPanelOpen(true)}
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
        
        <InsightsControlPanel
          isOpen={isControlPanelOpen}
          onClose={() => setIsControlPanelOpen(false)}
          onAddContent={handleAddContent}
          displayMode={displayModes.insights}
          onDisplayModeChange={(mode) => updateDisplayMode('insights', mode)}
        />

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
