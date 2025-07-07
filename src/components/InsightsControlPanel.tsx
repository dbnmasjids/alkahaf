
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, BookOpen, Plus } from "lucide-react";

interface InsightsControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddContent: (contentData: any) => void;
}

const InsightsControlPanel = ({ isOpen, onClose, onAddContent }: InsightsControlPanelProps) => {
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

  const categories = [
    "Spirituality", "Finance", "Ramadan", "Dhikr", "Islamic Ethics", "Quran Studies",
    "Fiqh", "Biography", "History", "Islamic Jurisprudence", "Contemporary Issues"
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setFormData({ ...formData, pdfFile: file });
      // Auto-calculate file size
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
      setFormData(prev => ({ ...prev, size: `${sizeInMB} MB` }));
    }
  };

  const handleSubmit = () => {
    if (formData.title && formData.type && formData.category && formData.pdfFile) {
      onAddContent(formData);
      setFormData({
        title: "", author: "Al Kahaf Publications", type: "", category: "",
        description: "", pages: "", size: "", pdfFile: null
      });
      onClose();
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
          <Button onClick={handleSubmit}>
            <Plus className="h-4 w-4 mr-2" />
            Add Content
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InsightsControlPanel;
