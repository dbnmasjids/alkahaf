
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { uploadFile, getFileSize, validateAudioFile } from "@/lib/supabaseStorage";
import { toast } from "sonner";

interface AudioFormData {
  title: string;
  speaker: string;
  duration: string;
  topic: string;
  description: string;
  audioFile: File | null;
}

interface AudioFormTabProps {
  onAddAudio: (audioData: AudioFormData) => void;
  onClose: () => void;
}

const AudioFormTab = ({ onAddAudio, onClose }: AudioFormTabProps) => {
  const [formData, setFormData] = useState<AudioFormData>({
    title: "",
    speaker: "",
    duration: "",
    topic: "",
    description: "",
    audioFile: null
  });
  const [isUploading, setIsUploading] = useState(false);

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
    if (file && validateAudioFile(file)) {
      setFormData({ ...formData, audioFile: file });
    } else if (file) {
      toast.error("Please select a valid audio file (max 100MB)");
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.speaker || !formData.topic || !formData.audioFile) {
      toast.error("Please fill in all required fields and upload an audio file");
      return;
    }

    setIsUploading(true);
    try {
      // Upload file to Supabase storage
      const { url, fileName } = await uploadFile(formData.audioFile, 'audios');
      
      // Save to database
      const tableData = {
        title: formData.title,
        speaker: formData.speaker,
        duration: formData.duration || "Unknown",
        topic: formData.topic,
        description: formData.description,
        audio_file_url: url,
        audio_file_name: fileName,
        file_size_mb: getFileSize(formData.audioFile)
      };

      const { error } = await (supabase as any)
        .from('audio_tracks')
        .insert(tableData);

      if (error) throw error;

      toast.success("Audio uploaded successfully!");
      
      // Reset form
      setFormData({
        title: "", speaker: "", duration: "", topic: "", description: "", audioFile: null
      });
      onClose();
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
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
        <Button onClick={handleSubmit} disabled={isUploading}>
          <Plus className="h-4 w-4 mr-2" />
          {isUploading ? "Uploading..." : "Add Audio"}
        </Button>
      </div>
    </div>
  );
};

export default AudioFormTab;
