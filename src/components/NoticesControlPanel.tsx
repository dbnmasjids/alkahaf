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
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Upload, Bell, Plus, Trash2, List, Calendar as CalendarIcon, Clock, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile, getFileSize } from "@/lib/supabaseStorage";
import { deleteNotice } from "@/lib/deleteHelpers";
import { toast } from "sonner";

interface Notice {
  id: string;
  title: string;
  description?: string;
  poster_url: string;
  poster_file_name: string;
  event_date?: string;
  notice_type: string;
  priority: number;
  is_active: boolean;
  created_at: string;
}

interface NoticesControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNotice?: () => void;
}

const NoticesControlPanel = ({ 
  isOpen, 
  onClose, 
  onAddNotice
}: NoticesControlPanelProps) => {
  const [activeTab, setActiveTab] = useState("add");
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    notice_type: "",
    priority: "5",
    event_date: undefined as Date | undefined,
    expiry_date: undefined as Date | undefined,
    image: null as File | null
  });

  const noticeTypes = [
    { value: "upcoming", label: "Upcoming Event", color: "bg-blue-100 text-blue-800" },
    { value: "info", label: "Information", color: "bg-green-100 text-green-800" },
    { value: "urgent", label: "Urgent", color: "bg-red-100 text-red-800" },
    { value: "announcement", label: "Announcement", color: "bg-purple-100 text-purple-800" }
  ];

  const loadNotices = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('notices')
        .select('*')
        .order('priority', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotices(data || []);
    } catch (error) {
      console.error('Error loading notices:', error);
      toast.error('Failed to load notices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadNotices();
    }
  }, [isOpen]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setFormData({ ...formData, image: file });
    } else if (file) {
      toast.error("Please select a valid image file");
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.notice_type || !formData.image) {
      toast.error("Please fill in title, notice type, and upload an image");
      return;
    }

    setIsUploading(true);
    try {
      // Upload image to Supabase storage
      const { url, fileName } = await uploadFile(formData.image, 'posters');

      // Calculate expiry date handling
      const currentDate = new Date();
      const expiryDate = formData.expiry_date || new Date(currentDate.getTime() + (90 * 24 * 60 * 60 * 1000)); // Default 90 days
      
      // Save to database
      const noticeData = {
        title: formData.title,
        description: formData.description || null,
        poster_url: url,
        poster_file_name: fileName,
        event_date: formData.event_date ? format(formData.event_date, 'yyyy-MM-dd') : null,
        notice_type: formData.notice_type,
        priority: parseInt(formData.priority),
        is_active: new Date() < expiryDate, // Auto-activate if not expired
        expiry_date: format(expiryDate, 'yyyy-MM-dd HH:mm:ss')
      };

      const { error } = await supabase
        .from('notices')
        .insert(noticeData);

      if (error) throw error;

      toast.success("Notice created successfully!");
      
      // Reset form
      setFormData({
        title: "", description: "", notice_type: "", priority: "5",
        event_date: undefined, expiry_date: undefined, image: null
      });

      // Reload notices
      await loadNotices();
      onAddNotice?.();
      
    } catch (error) {
      console.error('Error creating notice:', error);
      toast.error("Failed to create notice. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (notice: Notice) => {
    if (!confirm(`Are you sure you want to delete "${notice.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteNotice(notice.id, notice.poster_url);
      toast.success("Notice deleted successfully!");
      await loadNotices();
    } catch (error) {
      console.error('Error deleting notice:', error);
      toast.error("Failed to delete notice");
    }
  };

  const toggleNoticeStatus = async (notice: Notice) => {
    try {
      const { error } = await supabase
        .from('notices')
        .update({ is_active: !notice.is_active })
        .eq('id', notice.id);

      if (error) throw error;
      
      toast.success(`Notice ${!notice.is_active ? 'activated' : 'deactivated'} successfully!`);
      await loadNotices();
    } catch (error) {
      console.error('Error updating notice status:', error);
      toast.error("Failed to update notice status");
    }
  };

  const getNoticeTypeConfig = (type: string) => {
    return noticeTypes.find(t => t.value === type) || noticeTypes[0];
  };

  const isExpired = (notice: Notice) => {
    // Check if notice has expired based on event_date or a theoretical expiry_date
    if (notice.event_date) {
      return new Date(notice.event_date) < new Date();
    }
    return false;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary">
            <Bell className="h-5 w-5" />
            Notices Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="add" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Create Notice
            </TabsTrigger>
            <TabsTrigger value="manage" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              Manage Notices ({notices.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="add">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Notice Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter notice title"
                    className="border-primary/30 focus:border-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="notice_type">Notice Type *</Label>
                  <Select value={formData.notice_type} onValueChange={(value) => setFormData({ ...formData, notice_type: value })}>
                    <SelectTrigger className="border-primary/30 focus:border-primary">
                      <SelectValue placeholder="Select notice type" />
                    </SelectTrigger>
                    <SelectContent>
                      {noticeTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <div className={cn("w-3 h-3 rounded-full", type.color.split(' ')[0])}></div>
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the notice"
                  className="border-primary/30 focus:border-primary min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                    <SelectTrigger className="border-primary/30 focus:border-primary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 - Lowest</SelectItem>
                      <SelectItem value="3">3 - Low</SelectItem>
                      <SelectItem value="5">5 - Medium</SelectItem>
                      <SelectItem value="7">7 - High</SelectItem>
                      <SelectItem value="9">9 - Highest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Event Date (Optional)</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal border-primary/30",
                          !formData.event_date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.event_date ? format(formData.event_date, "PPP") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.event_date}
                        onSelect={(date) => setFormData({ ...formData, event_date: date })}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label>Expiry Date (Optional)</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal border-primary/30",
                          !formData.expiry_date && "text-muted-foreground"
                        )}
                      >
                        <Clock className="mr-2 h-4 w-4" />
                        {formData.expiry_date ? format(formData.expiry_date, "PPP") : "Auto (90 days)"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.expiry_date}
                        onSelect={(date) => setFormData({ ...formData, expiry_date: date })}
                        disabled={(date) => date < new Date()}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div>
                <Label htmlFor="image">Notice Poster *</Label>
                <div className="border-2 border-dashed border-primary/30 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-primary/60" />
                  <p className="text-sm text-muted-foreground mb-2">Choose a poster image or drag and drop</p>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => document.getElementById('image')?.click()}
                    className="border-primary text-primary hover:bg-primary hover:text-white"
                  >
                    Browse Files
                  </Button>
                  {formData.image && (
                    <p className="text-sm text-green-600 mt-2">
                      Selected: {formData.image.name} ({getFileSize(formData.image)} MB)
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isUploading}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {isUploading ? "Creating..." : "Create Notice"}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="manage">
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading notices...</div>
              ) : notices.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No notices found. Create your first notice!</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {notices.map((notice) => {
                    const typeConfig = getNoticeTypeConfig(notice.notice_type);
                    const expired = isExpired(notice);
                    
                    return (
                      <Card key={notice.id} className={cn(
                        "border-primary/20",
                        !notice.is_active && "opacity-60",
                        expired && "border-red-200 bg-red-50/50"
                      )}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <CardTitle className="text-lg text-primary">{notice.title}</CardTitle>
                                {expired && <AlertTriangle className="h-4 w-4 text-red-500" />}
                              </div>
                              {notice.description && (
                                <p className="text-sm text-muted-foreground mt-1">{notice.description}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={typeConfig.color}>
                                {typeConfig.label}
                              </Badge>
                              <Badge variant="outline" className={notice.is_active ? "text-green-600" : "text-red-600"}>
                                {notice.is_active ? "Active" : "Inactive"}
                              </Badge>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleNoticeStatus(notice)}
                                className="text-blue-600 border-blue-200 hover:bg-blue-50"
                              >
                                {notice.is_active ? "Deactivate" : "Activate"}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(notice)}
                                className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <span>Priority: {notice.priority}</span>
                            {notice.event_date && (
                              <>
                                <span>•</span>
                                <span>Event: {format(new Date(notice.event_date), 'PPP')}</span>
                              </>
                            )}
                            <span>•</span>
                            <span>Created: {format(new Date(notice.created_at), 'PPP')}</span>
                            {expired && (
                              <>
                                <span>•</span>
                                <span className="text-red-600 font-medium">Expired</span>
                              </>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default NoticesControlPanel;