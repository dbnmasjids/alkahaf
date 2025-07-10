import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download, Eye, Clock, User } from "lucide-react";
import { useState } from "react";
import InsightsControlPanel from "./InsightsControlPanel";
import PDFViewer from "./ArticlesPublications/PDFViewer";

const ArticlesPublications = () => {
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const [selectedPdfPath, setSelectedPdfPath] = useState<string | null>(null);

  const [articles, setArticles] = useState([
    {
      id: 1,
      title: "Tahajjud: An Obsession with Night Prayer",
      author: "Al Kahaf Publications",
      excerpt: "A detailed exploration of the blessed night prayer and its spiritual significance in Islamic practice.",
      readTime: "12 min read",
      category: "Spirituality",
      publishDate: "2024-01-15",
      pdfFile: "/Tahajjud An Obession.pdf"
    },
    {
      id: 2,
      title: "The Considerate Creditor",
      author: "Al Kahaf Publications",
      excerpt: "Understanding Islamic principles of lending, borrowing, and financial dealings in Islam.",
      readTime: "8 min read",
      category: "Finance",
      publishDate: "2024-01-10",
      pdfFile: "/The Considerate Creditor Kahf.pdf"
    },
    {
      id: 3,
      title: "Things to be Avoided During Ramadhan",
      author: "Al Kahaf Publications",
      excerpt: "Essential guidance for maintaining the sanctity and spiritual benefits of the holy month.",
      readTime: "6 min read",
      category: "Ramadan",
      publishDate: "2024-01-05",
      pdfFile: "/Things to be avoided during Ramadhan.pdf"
    },
    {
      id: 4,
      title: "Virtues of Reciting Hasbiyallah Daily",
      author: "Al Kahaf Publications",
      excerpt: "The spiritual benefits and rewards of this powerful dhikr in daily Islamic practice.",
      readTime: "4 min read",
      category: "Dhikr",
      publishDate: "2024-01-01",
      pdfFile: "/Virtues of Reciting Hasbiyallah Daily Poster.pdf"
    }
  ]);

  const [publications, setPublications] = useState([
    {
      id: 1,
      title: "Chastity and Modesty",
      author: "Al Kahaf Publications",
      description: "A comprehensive guide to Islamic principles of modesty and chastity in modern times.",
      pages: 85,
      format: "PDF",
      size: "2.1 MB",
      category: "Islamic Ethics",
      pdfFile: "/ebooks/Chastity and Modesty.pdf"
    },
    {
      id: 2,
      title: "Huqooq ul Quran",
      author: "Al Kahaf Publications",
      description: "Understanding the rights of the Quran upon every Muslim believer.",
      pages: 120,
      format: "PDF",
      size: "3.2 MB",
      category: "Quran Studies",
      pdfFile: "/ebooks/Huqooq ul Quran.pdf"
    },
    {
      id: 3,
      title: "Irshadus Sawwam",
      author: "Al Kahaf Publications",
      description: "Guidance for those who fast - comprehensive rulings and wisdom about fasting.",
      pages: 95,
      format: "PDF",
      size: "2.8 MB",
      category: "Fiqh",
      pdfFile: "/ebooks/Irshadus Sawwam.pdf"
    },
    {
      id: 4,
      title: "Women of Paradise",
      author: "Al Kahaf Publications",
      description: "Stories and lessons from the righteous women mentioned in Islamic sources.",
      pages: 140,
      format: "PDF",
      size: "4.1 MB",
      category: "Biography",
      pdfFile: "/ebooks/Women of Paradise.pdf"
    },
    {
      id: 5,
      title: "Women of Wonder in Islamic History",
      author: "Al Kahaf Publications",
      description: "Remarkable achievements and contributions of women throughout Islamic history.",
      pages: 180,
      format: "PDF",
      size: "5.2 MB",
      category: "History",
      pdfFile: "/ebooks/Women of Wonder in Islamic History.pdf"
    },
    {
      id: 6,
      title: "The Importance of Pious Company",
      author: "Al Kahaf Publications",
      description: "Understanding the significance of righteous companionship in spiritual development.",
      pages: 78,
      format: "PDF",
      size: "1.9 MB",
      category: "Spirituality",
      pdfFile: "/ebooks/The Importance of Pious Company .pdf"
    }
  ]);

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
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
              {publications.map((publication) => (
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
