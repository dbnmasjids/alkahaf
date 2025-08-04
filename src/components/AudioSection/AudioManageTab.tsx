import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Music } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { deleteAudioTrack } from "@/lib/deleteHelpers";
import { toast } from "sonner";

interface AudioTrack {
  id: string;
  title: string;
  speaker: string;
  duration: string;
  topic: string;
  description?: string;
  audio_file_url: string;
  file_size_mb?: number;
  created_at: string;
}

interface AudioManageTabProps {
  onRefresh?: () => void;
}

const AudioManageTab = ({ onRefresh }: AudioManageTabProps) => {
  const [tracks, setTracks] = useState<AudioTrack[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTracks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('audio_tracks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTracks(data || []);
    } catch (error) {
      console.error('Error loading tracks:', error);
      toast.error('Failed to load audio tracks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTracks();
  }, []);

  const handleDelete = async (track: AudioTrack) => {
    if (!confirm(`Are you sure you want to delete "${track.title}" by ${track.speaker}? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteAudioTrack(track.id, track.audio_file_url);
      toast.success("Audio track deleted successfully!");
      await loadTracks();
      onRefresh?.();
    } catch (error) {
      console.error('Error deleting track:', error);
      toast.error("Failed to delete audio track");
    }
  };

  const getTopicBadgeColor = (topic: string) => {
    const colors = {
      'Hadith': 'bg-blue-100 text-blue-800',
      'Tafsir': 'bg-green-100 text-green-800',
      'Youth Guidance': 'bg-purple-100 text-purple-800',
      'Islamic Ethics': 'bg-teal-100 text-teal-800',
      'Fiqh': 'bg-orange-100 text-orange-800',
      'Spirituality': 'bg-pink-100 text-pink-800',
    };
    return colors[topic as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading audio tracks...</div>;
  }

  if (tracks.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No audio tracks found. Add your first audio track!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-audio-primary">Audio Library ({tracks.length} tracks)</h3>
        <Button variant="outline" onClick={loadTracks} size="sm">
          Refresh
        </Button>
      </div>
      
      <div className="grid gap-4">
        {tracks.map((track) => (
          <Card key={track.id} className="border-audio-accent/20">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg text-audio-primary">{track.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">by {track.speaker}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getTopicBadgeColor(track.topic)}>
                    {track.topic}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(track)}
                    className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {track.description && (
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {track.description}
                </p>
              )}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Duration: {track.duration}</span>
                <span>•</span>
                <span>Size: {track.file_size_mb}MB</span>
                <span>•</span>
                <span>Added: {new Date(track.created_at).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AudioManageTab;