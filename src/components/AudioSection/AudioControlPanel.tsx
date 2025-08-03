
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Music, Image, User } from "lucide-react";
import AudioFormTab from "./AudioFormTab";
import BackgroundTab from "./BackgroundTab";
import SpeakerImageTab from "./SpeakerImageTab";
import ModuleToggleSwitch from "@/components/ModuleToggleSwitch";
import { DisplayMode } from "@/hooks/useDisplayMode";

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
  speakerImage?: string;
  onSpeakerImageChange?: (image: string) => void;
  displayMode: DisplayMode;
  onDisplayModeChange: (mode: DisplayMode) => void;
}

const AudioControlPanel = ({ 
  isOpen, 
  onClose, 
  onAddAudio, 
  backgroundSettings, 
  onBackgroundSettingsChange,
  speakerImage,
  onSpeakerImageChange,
  displayMode,
  onDisplayModeChange 
}: AudioControlPanelProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Audio Library Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <ModuleToggleSwitch 
          mode={displayMode}
          onModeChange={onDisplayModeChange}
          moduleName="Audio Library"
        />
        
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

          <TabsContent value="audio">
            <AudioFormTab 
              onAddAudio={onAddAudio}
              onClose={onClose}
            />
          </TabsContent>

          <TabsContent value="background">
            <BackgroundTab 
              backgroundSettings={backgroundSettings}
              onBackgroundSettingsChange={onBackgroundSettingsChange}
            />
          </TabsContent>

          <TabsContent value="speakers">
            <SpeakerImageTab 
              speakerImage={speakerImage}
              onSpeakerImageChange={onSpeakerImageChange}
            />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AudioControlPanel;
