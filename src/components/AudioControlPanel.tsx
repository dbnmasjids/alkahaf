
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Music, Plus } from "lucide-react";

interface AudioControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAudio: (audioData: any) => void;
}

const AudioControlPanel = ({ isOpen, onClose, onAddAudio }: AudioControlPanelProps) => {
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData({ ...formData, audioFile: file });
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Audio Library Control Panel
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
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
            <div className="flex items-center gap-4">
              <Input
                id="audioFile"
                type="file"
                accept="audio/*"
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
            Add Audio
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AudioControlPanel;
