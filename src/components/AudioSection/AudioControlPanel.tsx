
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Upload, Music, Plus, Image, User } from "lucide-react";

interface AudioControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAudio: (audioData: any) => void;
  backgroundSettings: {
    enabled: boolean;
    image: string;
    opacity: number;
  };
  onBackgroundSettingsChange: (settings: any) => void;
}

const AudioControlPanel = ({ isOpen, onClose, onAddAudio, backgroundSettings, onBackgroundSettingsChange }: AudioControlPanelProps) => {
  const [formData, setFormData] = useState({
    title: "",
    speaker: "",
    duration: "",
    topic: "",
    description: "",
    audioFile: null as File | null
  });

  const speakers = [
    "Moulana Imraan Kajee", "Moulana Moosa Kajee", "Moulana Bilal Valli",
    "Moulana Ahmed Mohamedy", "Moulana Abdurrahman Lambat", "Moulana Dawood Seedat",
    "Moulana Ismail Bhayat", "Moulana Abdullah Khan", "Moulana Burhaan Mia",
    "Moulana Abdullah Molvi", "Mufti Muhammad Desai", "Mufti Radha ul Haq",
    "Moulana Ridhwan Kajee", "Moulana Shabbir Saloojee", "Mufti Yusuf Desai",
    "Mufti Yaqub Vally", "Qari Ismail Desai", "Mufti Ebrahim Salejee"
  ];

  const topics = [
    "Hadith", "Tafsir", "Youth Guidance", "Islamic Ethics", "Quran Recitation",
    "Islamic Finance", "Spirituality", "Fiqh", "Islamic History", "Prayer & Worship",
    "Family & Society", "Contemporary Issues", "Spiritual Development"
  ];

  const backgroundImages = [
    "/lovable-uploads/746a838f-3a9c-4d5c-8ae3-d0974bb2d6c6.png",
    "/lovable-uploads/01058906-e800-4676-806d-281e2e540c85.png",
    "/lovable-uploads/717c993e-bfe9-4edd-83f1-b6216733359b.png",
    "/lovable-uploads/c9ebda8d-e48d-4362-b3e1-4ba54974c590.png"
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData({ ...formData, audioFile: file });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target?.result as string;
        onBackgroundSettingsChange({ ...backgroundSettings, image: imageDataUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (formData.title && formData.speaker && formData.topic) {
      onAddAudio(formData);
      setFormData({
        title: "", speaker: "", duration: "", topic: "", description: "", audioFile: null
      });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Audio Library Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="audio" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="audio" className="flex items-center gap-2">
              <Music className="h-4 w-4" />
              Add Audio
            </TabsTrigger>
            <TabsTrigger value="background" className="flex items-center gap-2">
              <Image className="h-4 w-4" />
              Background
            </TabsTrigger>
            <TabsTrigger value="speakers" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Speaker Images
            </TabsTrigger>
          </TabsList>

          <TabsContent value="audio" className="space-y-4">
            <div>
              <Label htmlFor="title">Audio Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter audio title"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="speaker">Speaker</Label>
                <Select value={formData.speaker} onValueChange={(value) => setFormData({ ...formData, speaker: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select speaker" />
                  </SelectTrigger>
                  <SelectContent>
                    {speakers.map((speaker) => (
                      <SelectItem key={speaker} value={speaker}>{speaker}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="topic">Topic</Label>
                <Select value={formData.topic} onValueChange={(value) => setFormData({ ...formData, topic: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {topics.map((topic) => (
                      <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="duration">Duration (e.g., 28:15)</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="mm:ss"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description of the audio content"
              />
            </div>

            <div>
              <Label htmlFor="audioFile">Upload Audio File</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600 mb-2">Choose an audio file or drag and drop</p>
                <Input
                  id="audioFile"
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button 
                  variant="outline" 
                  onClick={() => document.getElementById('audioFile')?.click()}
                >
                  Browse Files
                </Button>
                {formData.audioFile && (
                  <p className="text-sm text-green-600 mt-2">
                    Selected: {formData.audioFile.name}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                <Plus className="h-4 w-4 mr-2" />
                Add Audio
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="background" className="space-y-4">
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
                          backgroundSettings.image === image ? 'border-primary ring-2 ring-primary/20' : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => onBackgroundSettingsChange({ ...backgroundSettings, image })}
                      >
                        <img src={image} alt={`Background ${index + 1}`} className="w-full h-20 object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Upload Custom Background Image</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors mt-2">
                    <Image className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm text-gray-600 mb-3">
                      Upload a custom background image for the audio section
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
                      Choose Image
                    </Button>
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
              </>
            )}
          </TabsContent>

          <TabsContent value="speakers" className="space-y-4">
            <div>
              <Label>Add Images to Speaker Blocks</Label>
              <p className="text-sm text-muted-foreground mb-4">
                Upload an image that will be applied to all speaker blocks with a colored overlay matching each speaker's theme.
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <User className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600 mb-3">
                  Choose an image for speaker blocks background
                </p>
                <Input
                  id="speaker-image"
                  type="file"
                  accept="image/*"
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
              
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">How it works:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• The same image will be used for all speaker blocks</li>
                  <li>• Each speaker block will have a colored overlay matching their icon color</li>
                  <li>• The overlay will be semi-transparent to show the image underneath</li>
                  <li>• Speaker information will remain clearly visible on top</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AudioControlPanel;
