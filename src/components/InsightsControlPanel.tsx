
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, BookOpen, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile, getFileSize, validatePDFFile } from "@/lib/supabaseStorage";
import { toast } from "sonner";
import ModuleToggleSwitch from "@/components/ModuleToggleSwitch";
import { DisplayMode } from "@/hooks/useDisplayMode";

interface InsightsControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddContent: (contentData: any) => void;
  displayMode: DisplayMode;
  onDisplayModeChange: (mode: DisplayMode) => void;
}

const InsightsControlPanel = ({ 
  isOpen, 
  onClose, 
  onAddContent, 
  displayMode, 
  onDisplayModeChange 
}: InsightsControlPanelProps) => {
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && validatePDFFile(file)) {
      setFormData({ ...formData, pdfFile: file });
      // Auto-calculate file size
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
      // Determine bucket based on content type
      const bucket = formData.type === 'article' ? 'articles' : 'ebools';
      
      // Upload file to Supabase storage
      const { url, fileName } = await uploadFile(formData.pdfFile, bucket);
      
      // Save to database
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

      if (formData.type === 'article') {
        const { error } = await (supabase as any)
          .from('articles')
          .insert(tableData);
        if (error) throw error;
      } else {
        const { error } = await (supabase as any)
          .from('publications')
          .insert(tableData);
        if (error) throw error;
      }

      toast.success(`${formData.type === 'article' ? 'Article' : 'Publication'} uploaded successfully!`);
      
      // Reset form
      setFormData({
        title: "", author: "Al Kahaf Publications", type: "", category: "",
        description: "", pages: "", size: "", pdfFile: null
      });
      onClose();
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Islamic Insights Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <ModuleToggleSwitch 
          mode={displayMode}
          onModeChange={onDisplayModeChange}
          moduleName="Islamic Insights"
        />
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter title"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="type">Content Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="article">Article</SelectItem>
                  <SelectItem value="ebook">E-Book</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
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
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description or excerpt"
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
                />
              </div>
              <div>
                <Label htmlFor="size">File Size</Label>
                <Input
                  id="size"
                  value={formData.size}
                  readOnly
                  placeholder="Auto-calculated"
                />
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="pdfFile">Upload PDF File</Label>
            <div className="flex items-center gap-4">
              <Input
                id="pdfFile"
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="flex-1"
              />
              <Button variant="outline" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Browse
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isUploading}>
            <Plus className="h-4 w-4 mr-2" />
            {isUploading ? "Uploading..." : "Add Content"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InsightsControlPanel;
