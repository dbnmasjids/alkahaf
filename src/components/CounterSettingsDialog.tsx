
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Image as ImageIcon } from "lucide-react";

interface CounterSettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  currentImage: string;
  onImageChange: (imageUrl: string) => void;
}

const CounterSettingsDialog = ({ isOpen, onClose, currentImage, onImageChange }: CounterSettingsDialogProps) => {
  const [selectedImage, setSelectedImage] = useState(currentImage);

  const predefinedImages = [
    {
      url: "/lovable-uploads/746a838f-3a9c-4d5c-8ae3-d0974bb2d6c6.png",
      name: "Crescent Moon & Stars"
    },
    {
      url: "/lovable-uploads/01058906-e800-4676-806d-281e2e540c85.png", 
      name: "Mountain Night Sky"
    },
    {
      url: "/lovable-uploads/717c993e-bfe9-4edd-83f1-b6216733359b.png",
      name: "Ancient Parchment"
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setSelectedImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onImageChange(selectedImage);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            Counter Background Settings
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <Label className="text-base font-medium mb-4 block">Choose from Gallery</Label>
            <div className="grid grid-cols-2 gap-4">
              {predefinedImages.map((image, index) => (
                <div
                  key={index}
                  className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === image.url
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedImage(image.url)}
                >
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                    <span className="text-white text-sm font-medium">{image.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <Label className="text-base font-medium mb-4 block">Upload Custom Image</Label>
            <div className="flex items-center gap-4">
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="flex-1"
              />
              <Button variant="outline" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload
              </Button>
            </div>
          </div>

          {selectedImage && selectedImage !== currentImage && (
            <div className="border rounded-lg p-4">
              <Label className="text-sm font-medium mb-2 block">Preview</Label>
              <img
                src={selectedImage}
                alt="Preview"
                className="w-full h-32 object-cover rounded"
              />
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Apply Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CounterSettingsDialog;
