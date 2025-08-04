import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download } from "lucide-react";
import ArticlesTab from "./ArticlesTab";
import PublicationsTab from "./PublicationsTab";
import PDFViewer from "./PDFViewer";
import InsightsControlPanel from "../InsightsControlPanel";
import { useDisplayMode } from "@/hooks/useDisplayMode";
import { supabase } from "@/integrations/supabase/client";

const ArticlesPublications = () => {
  const [articles, setArticles] = useState([]);
  const [publications, setPublications] = useState([]);
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
  const [selectedPDF, setSelectedPDF] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { displayModes } = useDisplayMode();

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      const [articlesResponse, publicationsResponse] = await Promise.all([
        supabase.from('articles').select('*').order('created_at', { ascending: false }),
        supabase.from('publications').select('*').order('created_at', { ascending: false })
      ]);

      if (articlesResponse.data) {
        const formattedArticles = articlesResponse.data.map(article => ({
          id: article.id,
          title: article.title,
          author: article.author,
          excerpt: article.excerpt || '',
          readTime: article.read_time || '5 min read',
          category: article.category,
          pdfFile: article.pdf_file_url
        }));
        setArticles(formattedArticles);
      }

      if (publicationsResponse.data) {
        const formattedPublications = publicationsResponse.data.map(publication => ({
          id: publication.id,
          title: publication.title,
          author: publication.author,
          description: publication.description || '',
          pages: publication.pages || 0,
          format: publication.format || 'PDF',
          size: publication.file_size_mb ? `${publication.file_size_mb} MB` : 'Unknown',
          category: publication.category,
          pdfFile: `https://pmgwhsdwctqkgyxdacro.supabase.co/storage/v1/object/public/publications/publications/${publication.pdf_file_name}`
        }));
        setPublications(formattedPublications);
      }
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContent = () => {
    // Refresh content after adding new items
    loadContent();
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