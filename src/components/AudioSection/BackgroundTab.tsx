
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Upload, Image } from "lucide-react";

interface BackgroundSettings {
  enabled: boolean;
  image: string;
  opacity: number;
}

interface BackgroundTabProps {
  backgroundSettings: BackgroundSettings;
  onBackgroundSettingsChange: (settings: BackgroundSettings) => void;
}

const BackgroundTab = ({ backgroundSettings, onBackgroundSettingsChange }: BackgroundTabProps) => {
  const [previewBackgroundImage, setPreviewBackgroundImage] = useState<string>(backgroundSettings.image);

  const backgroundImages = [
    "/lovable-uploads/a2dae7b6-ded1-4c3e-9a37-11417c057e90.png",
    "/lovable-uploads/629d3a6a-3a76-41da-99e9-2824f19e0aaa.png",
    "/lovable-uploads/5042618a-8376-411e-98e7-77130806bb5a.png",
    "/lovable-uploads/ceda82dd-a1dd-4b4f-ae2c-6b6e84fcaa17.png"
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target?.result as string;
        setPreviewBackgroundImage(imageDataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const applyBackgroundChanges = () => {
    onBackgroundSettingsChange({ ...backgroundSettings, image: previewBackgroundImage });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label htmlFor="background-toggle">Enable Background Image</Label>
        <Switch
          id="background-toggle"
          checked={backgroundSettings.enabled}
          onCheckedChange={(enabled) => 
            onBackgroundSettingsChange({ ...backgroundSettings, enabled })
          }
        />
      </div>

      {backgroundSettings.enabled && (
        <>
          <div>
            <Label>Preset Background Images</Label>
            <div className="grid grid-cols-2 gap-3 mt-3">
              {backgroundImages.map((image, index) => (
                <div
                  key={index}
                  className={`cursor-pointer border-2 rounded-lg overflow-hidden transition-all hover:scale-105 ${
                    previewBackgroundImage === image ? 'border-primary ring-2 ring-primary/20' : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setPreviewBackgroundImage(image)}
                >
                  <img src={image} alt={`Background ${index + 1}`} className="w-full h-20 object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label>Upload Custom Background Image</Label>
            <div className="bg-muted/50 rounded-lg p-6 border-2 border-dashed border-muted-foreground/20 hover:border-muted-foreground/40 transition-colors mt-2">
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 bg-background rounded-full">
                  <Image className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-foreground mb-2">Custom Background Image</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload your own image to use as the background for the audio section
                  </p>
                  <Input
                    id="custom-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button 
                    variant="outline" 
                    onClick={() => document.getElementById('custom-image')?.click()}
                    className="flex items-center gap-2"
                  >
                    <Upload className="h-4 w-4" />
                    Choose Image File
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <Label>Background Opacity: {Math.round(backgroundSettings.opacity * 100)}%</Label>
            <Slider
              value={[backgroundSettings.opacity]}
              onValueChange={([value]) => 
                onBackgroundSettingsChange({ ...backgroundSettings, opacity: value })
              }
              min={0.1}
              max={1}
              step={0.1}
              className="mt-2"
            />
          </div>

          <div className="flex justify-end pt-4 border-t">
            <Button onClick={applyBackgroundChanges} className="flex items-center gap-2">
              <Image className="h-4 w-4" />
              Apply Background Changes
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default BackgroundTab;
