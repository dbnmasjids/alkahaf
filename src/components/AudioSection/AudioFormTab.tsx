import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Upload, X, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { uploadFile, getFileSize, validateAudioFile, sanitizeFolderName } from '@/lib/supabaseStorage';
import { AddSpeakerModal } from './AddSpeakerModal';

interface AudioFormData {
  title: string;
  speaker: string;
  duration: string;
  topic: string;
  description: string;
  audioFile: File | null;
}

interface AudioFormTabProps {
  onAddAudio: (audioData: any) => void;
  onClose: () => void;
}

interface Speaker {
  id: string;
  name: string;
  specialty: string;
  initials: string;
  color: string;
  folder_name: string;
  is_active: boolean;
}

const AudioFormTab: React.FC<AudioFormTabProps> = ({ onAddAudio, onClose }) => {
  const [formData, setFormData] = useState<AudioFormData>({
    title: '',
    speaker: '',
    duration: '',
    topic: '',
    description: '',
    audioFile: null,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [isAddSpeakerModalOpen, setIsAddSpeakerModalOpen] = useState(false);
  const [isLoadingSpeakers, setIsLoadingSpeakers] = useState(true);

  const topics = [
    'Quran',
    'Hadith',
    'Fiqh',
    'Islamic History',
    'Spirituality',
    'Contemporary Issues',
    'Prayer & Worship',
    'Ramadan & Hajj',
  ];

  // Load speakers from database
  useEffect(() => {
    loadSpeakers();
  }, []);

  const loadSpeakers = async () => {
    try {
      setIsLoadingSpeakers(true);
      const { data, error } = await supabase
        .from('speakers')
        .select('*')
        .eq('is_active', true)
        .order('name');

      if (error) {
        console.error('Error loading speakers:', error);
        toast.error('Failed to load speakers');
        return;
      }

      setSpeakers(data || []);
    } catch (error) {
      console.error('Error loading speakers:', error);
      toast.error('Failed to load speakers');
    } finally {
      setIsLoadingSpeakers(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && validateAudioFile(file)) {
      setFormData(prev => ({ ...prev, audioFile: file }));
    } else if (file) {
      toast.error('Please select a valid audio file (max 100MB)');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.audioFile) {
      toast.error('Please select an audio file');
      return;
    }

    if (!formData.title || !formData.speaker || !formData.duration || !formData.topic) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsUploading(true);

    try {
      // Find speaker data for folder name
      const selectedSpeaker = speakers.find(s => s.name === formData.speaker);
      const folderName = selectedSpeaker?.folder_name || sanitizeFolderName(formData.speaker);

      // Upload file to speaker-specific folder in Supabase storage
      const { url, fileName } = await uploadFile(formData.audioFile, 'audios', folderName);
      const fileSize = getFileSize(formData.audioFile);

      // Insert into database
      const { data, error } = await supabase
        .from('audio_tracks')
        .insert([
          {
            title: formData.title,
            speaker: formData.speaker,
            duration: formData.duration,
            topic: formData.topic,
            description: formData.description,
            audio_file_url: url,
            audio_file_name: fileName,
            file_size_mb: fileSize,
          },
        ])
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }

      toast.success('Audio uploaded successfully!');
      onAddAudio(data);
      
      // Reset form
      setFormData({
        title: '',
        speaker: '',
        duration: '',
        topic: '',
        description: '',
        audioFile: null,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`Upload failed: ${error.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddNewSpeaker = () => {
    setIsAddSpeakerModalOpen(true);
  };

  const handleSpeakerAdded = () => {
    loadSpeakers(); // Refresh speakers list
  };

  const handleSpeakerChange = (value: string) => {
    if (value === "__add_new__") {
      handleAddNewSpeaker();
      return;
    }
    setFormData(prev => ({ ...prev, speaker: value }));
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Audio Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter audio title"
            required
            disabled={isUploading}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="speaker">Speaker</Label>
            <Select value={formData.speaker} onValueChange={handleSpeakerChange} disabled={isLoadingSpeakers || isUploading}>
              <SelectTrigger>
                <SelectValue placeholder={isLoadingSpeakers ? "Loading speakers..." : "Select a speaker"} />
              </SelectTrigger>
              <SelectContent>
                {speakers.map((speaker) => (
                  <SelectItem key={speaker.id} value={speaker.name}>
                    {speaker.name}
                    {speaker.specialty && (
                      <span className="text-muted-foreground ml-2">({speaker.specialty})</span>
                    )}
                  </SelectItem>
                ))}
                <SelectItem value="__add_new__" className="border-t">
                  <div className="flex items-center gap-2 text-primary">
                    <Plus size={16} />
                    Add New Speaker
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="topic">Topic</Label>
            <Select value={formData.topic} onValueChange={(value) => setFormData(prev => ({ ...prev, topic: value }))} disabled={isUploading}>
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
            onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
            placeholder="mm:ss"
            required
            disabled={isUploading}
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Brief description of the audio content"
            disabled={isUploading}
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
              disabled={isUploading}
            />
            <Button 
              type="button"
              variant="outline" 
              onClick={() => document.getElementById('audioFile')?.click()}
              disabled={isUploading}
            >
              Browse Files
            </Button>
            {formData.audioFile && (
              <div className="flex items-center justify-center gap-2 mt-2">
                <p className="text-sm text-green-600">
                  Selected: {formData.audioFile.name}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setFormData(prev => ({ ...prev, audioFile: null }))}
                  disabled={isUploading}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose} disabled={isUploading}>
            Cancel
          </Button>
          <Button type="submit" disabled={isUploading}>
            <Plus className="h-4 w-4 mr-2" />
            {isUploading ? "Uploading..." : "Add Audio"}
          </Button>
        </div>
      </form>

      <AddSpeakerModal
        isOpen={isAddSpeakerModalOpen}
        onClose={() => setIsAddSpeakerModalOpen(false)}
        onSpeakerAdded={handleSpeakerAdded}
      />
    </div>
  );
};

export default AudioFormTab;