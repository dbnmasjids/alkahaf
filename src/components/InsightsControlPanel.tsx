import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, BookOpen, Plus, Trash2, Edit, FileText, Book } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile, getFileSize, validatePDFFile } from "@/lib/supabaseStorage";
import { deleteArticle, deletePublication } from "@/lib/deleteHelpers";
import { toast } from "sonner";

interface ContentItem {
  id: string;
  title: string;
  author: string;
  category: string;
  pdf_file_url: string;
  created_at: string;
  excerpt?: string;
  description?: string;
  pages?: number;
  file_size_mb?: number;
}

interface InsightsControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddContent: (contentData: any) => void;
}

const InsightsControlPanel = ({ 
  isOpen, 
  onClose, 
  onAddContent
}: InsightsControlPanelProps) => {
  const [activeTab, setActiveTab] = useState("add");
  const [articles, setArticles] = useState<ContentItem[]>([]);
  const [publications, setPublications] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "Al Kahaf Publications",
    type: "",
    category: "",
    description: "",
    pages: "",
    size: "",
    pdfFile: null as File | null
  });
  const [isUploading, setIsUploading] = useState(false);

  const categories = [
    "Spirituality", "Finance", "Ramadan", "Dhikr", "Islamic Ethics", "Quran Studies",
    "Fiqh", "Biography", "History", "Islamic Jurisprudence", "Contemporary Issues"
  ];

  const loadContent = async () => {
    setLoading(true);
    try {
      const [articlesResponse, publicationsResponse] = await Promise.all([
        supabase.from('articles').select('*').order('created_at', { ascending: false }),
        supabase.from('publications').select('*').order('created_at', { ascending: false })
      ]);

      if (articlesResponse.error) throw articlesResponse.error;
      if (publicationsResponse.error) throw publicationsResponse.error;

      setArticles(articlesResponse.data || []);
      setPublications(publicationsResponse.data || []);
    } catch (error) {
      console.error('Error loading content:', error);
      toast.error('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadContent();
    }
  }, [isOpen]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && validatePDFFile(file)) {
      setFormData({ ...formData, pdfFile: file });
      const sizeInMB = getFileSize(file);
      setFormData(prev => ({ ...prev, size: `${sizeInMB} MB` }));
    } else if (file) {
      toast.error("Please select a valid PDF file (max 50MB)");
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.type || !formData.category || !formData.pdfFile) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsUploading(true);
    try {
      const bucket = formData.type === 'article' ? 'articles' : 'ebooks';
      const { url, fileName } = await uploadFile(formData.pdfFile, bucket);
      
      const tableData = {
        title: formData.title,
        author: formData.author,
        category: formData.category,
        pdf_file_url: url,
        pdf_file_name: fileName,
        file_size_mb: getFileSize(formData.pdfFile),
        ...(formData.type === 'article' ? {
          excerpt: formData.description,
          read_time: "5 min read",
        } : {
          description: formData.description,
          pages: parseInt(formData.pages) || 0,
          format: "PDF"
        })
      };

      const { error } = await supabase
        .from(formData.type === 'article' ? 'articles' : 'publications')
        .insert(tableData);

      if (error) throw error;

      toast.success(`${formData.type === 'article' ? 'Article' : 'Publication'} uploaded successfully!`);
      
      setFormData({
        title: "", author: "Al Kahaf Publications", type: "", category: "",
        description: "", pages: "", size: "", pdfFile: null
      });
      
      await loadContent();
      onAddContent(tableData);
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteArticle = async (article: ContentItem) => {
    if (!confirm(`Are you sure you want to delete "${article.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteArticle(article.id, article.pdf_file_url);
      toast.success("Article deleted successfully!");
      await loadContent();
    } catch (error) {
      console.error('Error deleting article:', error);
      toast.error("Failed to delete article");
    }
  };

  const handleDeletePublication = async (publication: ContentItem) => {
    if (!confirm(`Are you sure you want to delete "${publication.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deletePublication(publication.id, publication.pdf_file_url);
      toast.success("Publication deleted successfully!");
      await loadContent();
    } catch (error) {
      console.error('Error deleting publication:', error);
      toast.error("Failed to delete publication");
    }
  };

  const getCategoryBadgeColor = (category: string) => {
    const colors = {
      'Spirituality': 'bg-purple-100 text-purple-800',
      'Finance': 'bg-green-100 text-green-800',
      'Ramadan': 'bg-blue-100 text-blue-800',
      'Dhikr': 'bg-orange-100 text-orange-800',
      'Islamic Ethics': 'bg-teal-100 text-teal-800',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-insights-primary">
            <BookOpen className="h-5 w-5" />
            Islamic Insights Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="add" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Content
            </TabsTrigger>
            <TabsTrigger value="articles" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Articles ({articles.length})
            </TabsTrigger>
            <TabsTrigger value="publications" className="flex items-center gap-2">
              <Book className="h-4 w-4" />
              Publications ({publications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="add">
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter title"
                  className="border-insights-accent/30 focus:border-insights-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Content Type *</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger className="border-insights-accent/30 focus:border-insights-primary">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="article">Article</SelectItem>
                      <SelectItem value="ebook">E-Book</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger className="border-insights-accent/30 focus:border-insights-primary">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="author">Author</Label>
                <Input
                  id="author"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="border-insights-accent/30 focus:border-insights-primary"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description or excerpt"
                  className="border-insights-accent/30 focus:border-insights-primary min-h-[100px]"
                />
              </div>

              {formData.type === "ebook" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pages">Pages</Label>
                    <Input
                      id="pages"
                      value={formData.pages}
                      onChange={(e) => setFormData({ ...formData, pages: e.target.value })}
                      placeholder="Number of pages"
                      className="border-insights-accent/30 focus:border-insights-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="size">File Size</Label>
                    <Input
                      id="size"
                      value={formData.size}
                      readOnly
                      placeholder="Auto-calculated"
                      className="border-insights-accent/30"
                    />
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="pdfFile">Upload PDF File *</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="pdfFile"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="flex-1 border-insights-accent/30 focus:border-insights-primary"
                  />
                  <Button variant="outline" className="flex items-center gap-2 border-insights-primary text-insights-primary hover:bg-insights-primary hover:text-white">
                    <Upload className="h-4 w-4" />
                    Browse
                  </Button>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isUploading}
                  className="bg-insights-primary hover:bg-insights-primary/90"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {isUploading ? "Uploading..." : "Add Content"}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="articles">
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading articles...</div>
              ) : articles.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No articles found. Add your first article!
                </div>
              ) : (
                <div className="grid gap-4">
                  {articles.map((article) => (
                    <Card key={article.id} className="border-insights-accent/20">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg text-insights-primary">{article.title}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">by {article.author}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getCategoryBadgeColor(article.category)}>
                              {article.category}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteArticle(article)}
                              className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {article.excerpt && (
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {article.excerpt}
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Size: {article.file_size_mb}MB</span>
                          <span>•</span>
                          <span>Added: {new Date(article.created_at).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="publications">
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading publications...</div>
              ) : publications.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No publications found. Add your first publication!
                </div>
              ) : (
                <div className="grid gap-4">
                  {publications.map((publication) => (
                    <Card key={publication.id} className="border-insights-accent/20">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg text-insights-primary">{publication.title}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">by {publication.author}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getCategoryBadgeColor(publication.category)}>
                              {publication.category}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeletePublication(publication)}
                              className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {publication.description && (
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {publication.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Pages: {publication.pages || 'N/A'}</span>
                          <span>•</span>
                          <span>Size: {publication.file_size_mb}MB</span>
                          <span>•</span>
                          <span>Added: {new Date(publication.created_at).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default InsightsControlPanel;