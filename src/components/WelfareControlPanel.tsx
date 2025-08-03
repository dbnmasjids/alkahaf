
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Heart, Plus } from "lucide-react";
import ModuleToggleSwitch from "@/components/ModuleToggleSwitch";
import { DisplayMode } from "@/hooks/useDisplayMode";

interface WelfareControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (projectData: any) => void;
  displayMode: DisplayMode;
  onDisplayModeChange: (mode: DisplayMode) => void;
}

const WelfareControlPanel = ({ 
  isOpen, 
  onClose, 
  onAddProject, 
  displayMode, 
  onDisplayModeChange 
}: WelfareControlPanelProps) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    target: "",
    raised: "",
    supporters: "",
    image: null as File | null
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
    }
  };

  const handleSubmit = () => {
    if (formData.title && formData.description && formData.location && formData.target) {
      const projectData = {
        ...formData,
        target: parseInt(formData.target),
        raised: parseInt(formData.raised) || 0,
        supporters: parseInt(formData.supporters) || 0,
        progress: Math.round((parseInt(formData.raised) || 0) / parseInt(formData.target) * 100)
      };
      onAddProject(projectData);
      setFormData({
        title: "", description: "", location: "", target: "", raised: "", supporters: "", image: null
      });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Welfare Project Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <ModuleToggleSwitch 
          mode={displayMode}
          onModeChange={onDisplayModeChange}
          moduleName="Welfare Projects"
        />
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Project Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter project title"
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the project and its impact"
            />
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Project location"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="target">Target Amount</Label>
              <Input
                id="target"
                type="number"
                value={formData.target}
                onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                placeholder="Target amount"
              />
            </div>
            <div>
              <Label htmlFor="raised">Amount Raised</Label>
              <Input
                id="raised"
                type="number"
                value={formData.raised}
                onChange={(e) => setFormData({ ...formData, raised: e.target.value })}
                placeholder="Current amount"
              />
            </div>
            <div>
              <Label htmlFor="supporters">Supporters</Label>
              <Input
                id="supporters"
                type="number"
                value={formData.supporters}
                onChange={(e) => setFormData({ ...formData, supporters: e.target.value })}
                placeholder="Number of supporters"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="image">Project Image (Optional)</Label>
            <div className="flex items-center gap-4">
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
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
            Add Project
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WelfareControlPanel;
