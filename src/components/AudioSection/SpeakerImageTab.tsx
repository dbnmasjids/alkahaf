
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, User, X } from "lucide-react";

interface SpeakerImageTabProps {
  speakerImage?: string;
  onSpeakerImageChange?: (image: string) => void;
}

const SpeakerImageTab = ({ speakerImage, onSpeakerImageChange }: SpeakerImageTabProps) => {
  const [previewSpeakerImage, setPreviewSpeakerImage] = useState<string>(speakerImage || "");

  const handleSpeakerImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target?.result as string;
        setPreviewSpeakerImage(imageDataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const applySpeakerImage = () => {
    if (previewSpeakerImage && onSpeakerImageChange) {
      onSpeakerImageChange(previewSpeakerImage);
    }
  };

  const removeSpeakerImage = () => {
    setPreviewSpeakerImage("");
    if (onSpeakerImageChange) {
      onSpeakerImageChange("");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-lg font-semibold">Speaker Block Images</Label>
        <p className="text-sm text-muted-foreground mb-6">
          Upload an image that will be applied to all speaker blocks. Each speaker will have a colored overlay matching their theme.
        </p>
        
        <div className="bg-muted/50 rounded-lg p-6 border-2 border-dashed border-muted-foreground/20 hover:border-muted-foreground/40 transition-colors">
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 bg-background rounded-full">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="text-center">
              <h4 className="font-medium text-foreground mb-2">Speaker Background Image</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Choose an image to display behind all speaker information cards
              </p>
              <Input
                id="speaker-image"
                type="file"
                accept="image/*"
                onChange={handleSpeakerImageUpload}
                className="hidden"
              />
              <Button 
                variant="outline" 
                onClick={() => document.getElementById('speaker-image')?.click()}
                className="flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                Upload Speaker Image
              </Button>
            </div>
          </div>
        </div>

        {previewSpeakerImage && (
          <div className="mt-6">
            <Label className="font-medium">Image Preview</Label>
            <div className="mt-3 relative">
              <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-border">
                <img 
                  src={previewSpeakerImage} 
                  alt="Speaker background preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-200/80 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg mb-2 mx-auto flex items-center justify-center text-white font-bold text-sm">
                      MIK
                    </div>
                    <p className="text-sm font-medium text-slate-700">Moulana Imraan Kajee</p>
                    <p className="text-xs text-slate-600">Hadith & Fiqh</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 h-8 w-8 p-0 bg-background/80 hover:bg-background"
                  onClick={removeSpeakerImage}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={applySpeakerImage} className="flex-1">
                  Apply to All Speakers
                </Button>
                <Button variant="outline" onClick={removeSpeakerImage}>
                  Remove Image
                </Button>
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2">How Speaker Images Work:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• The same image will be used as background for all speaker blocks</li>
            <li>• Each speaker block will have a colored overlay matching their icon color</li>
            <li>• The overlay will be semi-transparent to show the image underneath</li>
            <li>• Speaker information will remain clearly visible on top</li>
            <li>• You can remove the image anytime to go back to solid colored blocks</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SpeakerImageTab;
