import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download, Eye, Clock, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useAdmin } from "@/components/admin/AdminProvider";
import InsightsControlPanel from "./InsightsControlPanel";
import PDFViewer from "./ArticlesPublications/PDFViewer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const ArticlesPublications = () => {
  const { triggerAdminAction } = useAdmin();
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const [selectedPdfPath, setSelectedPdfPath] = useState<string | null>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [ebooks, setEbooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      
      // Load articles
      const { data: articlesData, error: articlesError } = await (supabase as any)
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });

      if (articlesError) throw articlesError;

      // Load e-books from storage bucket
      const { data: ebooksData, error: ebooksError } = await supabase.storage
        .from('ebooks')
        .list('', {
          limit: 100,
          offset: 0,
          sortBy: { column: 'created_at', order: 'desc' }
        });

      if (ebooksError) throw ebooksError;

      // Format articles data
      const formattedArticles = articlesData?.map((article: any) => ({
        id: article.id,
        title: article.title,
        author: article.author,
        excerpt: article.excerpt,
        readTime: article.read_time,
        category: article.category,
        publishDate: article.publish_date,
        pdfFile: article.pdf_file_url
      })) || [];

      // Format e-books data
      const formattedEbooks = ebooksData?.map((file: any) => ({
        id: file.id || file.name,
        title: file.name.replace('.pdf', '').replace(/_/g, ' '),
        author: 'Various Authors',
        description: `A comprehensive Islamic e-book covering important topics.`,
        pages: 'Unknown',
        format: 'PDF',
        size: file.metadata?.size ? `${(file.metadata.size / (1024 * 1024)).toFixed(1)} MB` : 'Unknown',
        category: 'Islamic Literature',
        pdfFile: `https://pmgwhsdwctqkgyxdacro.supabase.co/storage/v1/object/public/ebooks/${file.name}`
      })) || [];

      setArticles(formattedArticles);
      setEbooks(formattedEbooks);
      
    } catch (error) {
      console.error('Error loading content:', error);
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  const handleAddContent = async () => {
    // Refresh content after adding new items
    await loadContent();
  };

  const handleViewPDF = (pdfPath: string) => {
    console.log('Opening PDF viewer for:', pdfPath);
    setSelectedPdfPath(pdfPath);
    setPdfViewerOpen(true);
  };

  const handleDownloadPDF = async (pdfPath: string, title: string) => {
    try {
      console.log('Downloading PDF:', pdfPath);
      const response = await fetch(pdfPath);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open in new tab
      window.open(pdfPath, '_blank');
    }
  };

  return (
    <section 
      id="articles" 
      className="py-20 bg-muted/30 border-b-[3px] border-border cursor-pointer"
      onDoubleClick={() => triggerAdminAction('insights')}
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
              E-Books
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="articles" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-6 bg-gray-200 rounded mb-4"></div>
                      <div className="h-16 bg-gray-200 rounded mb-4"></div>
                      <div className="h-8 bg-gray-200 rounded"></div>
                    </CardContent>
                  </Card>
                ))
              ) : articles.map((article) => (
                <Card key={article.id} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-2">
                        {article.category}
                      </span>
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      onClick={() => handleViewPDF(article.pdfFile)}
                    >
                      <Eye className="h-3 w-3 mr-2" />
                      Read Article
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="publications" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-6 bg-gray-200 rounded mb-4"></div>
                      <div className="h-16 bg-gray-200 rounded mb-4"></div>
                      <div className="h-8 bg-gray-200 rounded"></div>
                    </CardContent>
                  </Card>
                ))
              ) : ebooks.map((publication) => (
                <Card key={publication.id} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full mb-2">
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
                        onClick={() => handleViewPDF(publication.pdfFile)}
                      >
                        <Eye className="h-3 w-3 mr-2" />
                        Preview
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        onClick={() => handleDownloadPDF(publication.pdfFile, publication.title)}
                      >
                        <Download className="h-3 w-3 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        
        <InsightsControlPanel
          isOpen={isControlPanelOpen}
          onClose={() => setIsControlPanelOpen(false)}
          onAddContent={handleAddContent}
        />

        <PDFViewer
          pdfPath={selectedPdfPath}
          isOpen={pdfViewerOpen}
          onClose={() => {
            setPdfViewerOpen(false);
            setSelectedPdfPath(null);
          }}
        />
      </div>
    </section>
  );
};

export default ArticlesPublications;
