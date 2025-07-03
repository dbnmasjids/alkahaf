import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download, Eye, Clock, User } from "lucide-react";

const ArticlesPublications = () => {
  const articles = [
    {
      id: 1,
      title: "The Five Pillars of Islam: A Comprehensive Guide",
      author: "Dr. Muhammad Ali",
      excerpt: "An in-depth exploration of the fundamental pillars that form the foundation of Islamic practice.",
      readTime: "12 min read",
      category: "Fundamentals",
      publishDate: "2024-01-15"
    },
    {
      id: 2,
      title: "Understanding Zakat: The Third Pillar Explained",
      author: "Sheikh Abdullah",
      excerpt: "A detailed analysis of the Islamic obligation of charitable giving and its impact on society.",
      readTime: "8 min read",
      category: "Worship",
      publishDate: "2024-01-10"
    },
    {
      id: 3,
      title: "The Role of Women in Early Islamic History",
      author: "Sheikh Fatima",
      excerpt: "Examining the significant contributions of women in the early Islamic community.",
      readTime: "15 min read",
      category: "History",
      publishDate: "2024-01-05"
    }
  ];

  const publications = [
    {
      id: 1,
      title: "A Beginner's Guide to Islamic Finance",
      author: "Dr. Omar Hassan",
      description: "Comprehensive introduction to Islamic banking and finance principles.",
      pages: 156,
      format: "PDF",
      size: "2.3 MB",
      category: "Finance"
    },
    {
      id: 2,
      title: "The Art of Islamic Calligraphy",
      author: "Ustadh Ahmad",
      description: "Beautiful collection showcasing the evolution of Arabic calligraphy in Islamic art.",
      pages: 89,
      format: "PDF",
      size: "15.7 MB",
      category: "Art & Culture"
    },
    {
      id: 3,
      title: "Prophetic Medicine in Modern Times",
      author: "Dr. Aisha Rahman",
      description: "Exploring traditional Islamic medicine and its relevance today.",
      pages: 203,
      format: "PDF",
      size: "4.1 MB",
      category: "Health"
    }
  ];

  return (
    <section id="articles" className="py-20 bg-muted/30 border-b-[3px] border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Knowledge Hub
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of articles and publications on Islamic topics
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
                    
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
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
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-3 w-3 mr-2" />
                        Preview
                      </Button>
                      <Button size="sm" className="flex-1 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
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
      </div>
    </section>
  );
};

export default ArticlesPublications;