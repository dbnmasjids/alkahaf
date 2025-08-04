import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Heart, Plus, Trash2, Edit, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile, getFileSize } from "@/lib/supabaseStorage";
import { deleteWelfareProject } from "@/lib/deleteHelpers";
import { toast } from "sonner";

interface WelfareProject {
  id: string;
  title: string;
  description: string;
  location: string;
  target_amount: number;
  current_amount: number;
  beneficiaries: number;
  status: string;
  image_url?: string;
  created_at: string;
}

interface WelfareControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (projectData: any) => void;
  onDeleteProject?: (id: string) => void;
}

const WelfareControlPanel = ({ 
  isOpen, 
  onClose, 
  onAddProject,
  onDeleteProject
}: WelfareControlPanelProps) => {
  const [activeTab, setActiveTab] = useState("add");
  const [projects, setProjects] = useState<WelfareProject[]>([]);
  const [loading, setLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    target_amount: "",
    current_amount: "",
    beneficiaries: "",
    status: "ongoing",
    image: null as File | null
  });

  const loadProjects = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('welfare_projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadProjects();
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
    if (!formData.title || !formData.description || !formData.location || !formData.target_amount) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsUploading(true);
    try {
      let imageUrl = "";
      let imageFileName = "";

      // Upload image if provided
      if (formData.image) {
        const { url, fileName } = await uploadFile(formData.image, 'posters');
        imageUrl = url;
        imageFileName = fileName;
      }

      // Save to database
      const projectData = {
        title: formData.title,
        description: formData.description,
        location: formData.location,
        target_amount: parseFloat(formData.target_amount),
        current_amount: parseFloat(formData.current_amount) || 0,
        beneficiaries: parseInt(formData.beneficiaries) || 0,
        status: formData.status,
        image_url: imageUrl || null,
        image_file_name: imageFileName || null,
      };

      const { error } = await supabase
        .from('welfare_projects')
        .insert(projectData);

      if (error) throw error;

      toast.success("Project added successfully!");
      
      // Reset form
      setFormData({
        title: "", description: "", location: "", target_amount: "",
        current_amount: "", beneficiaries: "", status: "ongoing", image: null
      });

      // Reload projects
      await loadProjects();
      onAddProject?.(projectData);
      
    } catch (error) {
      console.error('Error adding project:', error);
      toast.error("Failed to add project. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (project: WelfareProject) => {
    if (!confirm(`Are you sure you want to delete "${project.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteWelfareProject(project.id, project.image_url);
      toast.success("Project deleted successfully!");
      await loadProjects();
      onDeleteProject?.(project.id);
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error("Failed to delete project");
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-welfare-primary">
            <Heart className="h-5 w-5" />
            Welfare Projects Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="add" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Project
            </TabsTrigger>
            <TabsTrigger value="manage" className="flex items-center gap-2">
              <Edit className="h-4 w-4" />
              Manage Projects ({projects.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="add">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Project Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter project title"
                    className="border-welfare-accent/30 focus:border-welfare-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Project location"
                    className="border-welfare-accent/30 focus:border-welfare-primary"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the project and its impact"
                  className="border-welfare-accent/30 focus:border-welfare-primary min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="target_amount">Target Amount *</Label>
                  <Input
                    id="target_amount"
                    type="number"
                    value={formData.target_amount}
                    onChange={(e) => setFormData({ ...formData, target_amount: e.target.value })}
                    placeholder="Target amount"
                    className="border-welfare-accent/30 focus:border-welfare-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="current_amount">Current Amount</Label>
                  <Input
                    id="current_amount"
                    type="number"
                    value={formData.current_amount}
                    onChange={(e) => setFormData({ ...formData, current_amount: e.target.value })}
                    placeholder="Current amount"
                    className="border-welfare-accent/30 focus:border-welfare-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="beneficiaries">Beneficiaries</Label>
                  <Input
                    id="beneficiaries"
                    type="number"
                    value={formData.beneficiaries}
                    onChange={(e) => setFormData({ ...formData, beneficiaries: e.target.value })}
                    placeholder="Number of beneficiaries"
                    className="border-welfare-accent/30 focus:border-welfare-primary"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="image">Project Image</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="flex-1 border-welfare-accent/30 focus:border-welfare-primary"
                  />
                  <Button variant="outline" className="flex items-center gap-2 border-welfare-primary text-welfare-primary hover:bg-welfare-primary hover:text-white">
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
                  className="bg-welfare-primary hover:bg-welfare-primary/90"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {isUploading ? "Adding..." : "Add Project"}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="manage">
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading projects...</div>
              ) : projects.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No projects found. Add your first project!
                </div>
              ) : (
                <div className="grid gap-4">
                  {projects.map((project) => (
                    <Card key={project.id} className="border-welfare-accent/20">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg text-welfare-primary">{project.title}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">{project.location}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusBadgeColor(project.status)}>
                              {project.status}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(project)}
                              className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Target:</span>
                            <p className="text-welfare-primary">${project.target_amount?.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="font-medium">Raised:</span>
                            <p className="text-green-600">${project.current_amount?.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="font-medium">Beneficiaries:</span>
                            <p>{project.beneficiaries || 0}</p>
                          </div>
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

export default WelfareControlPanel;