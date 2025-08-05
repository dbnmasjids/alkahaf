import { Button } from "@/components/ui/button";
import AudioPlayer from "./AudioPlayer";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

interface Track {
  id: number;
  title: string;
  speaker: string;
  speakerId: number;
  duration: string;
  topic: string;
  description: string;
  audio_file_url?: string;
}

interface Speaker {
  id: number;
  name: string;
  specialty: string;
}

interface TracksTabProps {
  selectedSpeaker: Speaker | null;
  tracks: Track[];
  playingTrack: number | null;
  onBackToSpeakers: () => void;
  onTrackPlay: (trackId: number) => void;
}

const TracksTab = ({ selectedSpeaker, tracks, playingTrack, onBackToSpeakers, onTrackPlay }: TracksTabProps) => {
  const [speakerData, setSpeakerData] = useState<any>(null);

  useEffect(() => {
    if (selectedSpeaker) {
      loadSpeakerData();
    }
  }, [selectedSpeaker]);

  const loadSpeakerData = async () => {
    if (!selectedSpeaker) return;
    
    try {
      const { data } = await supabase
        .from('speakers')
        .select('*')
        .eq('name', selectedSpeaker.name)
        .single();
      
      setSpeakerData(data);
    } catch (error) {
      console.error('Error loading speaker data:', error);
    }
  };

  const getSpeakerThemeColors = (speakerColor: string) => {
    const colorMap: { [key: string]: { bg: string; border: string; badge: string } } = {
      blue: { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' },
      green: { bg: 'bg-stone-50/90', border: 'border-stone-400', badge: 'bg-stone-600' },
      purple: { bg: 'bg-neutral-50/90', border: 'border-neutral-400', badge: 'bg-neutral-600' },
      orange: { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' },
      red: { bg: 'bg-stone-50/90', border: 'border-stone-400', badge: 'bg-stone-600' },
      teal: { bg: 'bg-neutral-50/90', border: 'border-neutral-400', badge: 'bg-neutral-600' },
      indigo: { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' },
      pink: { bg: 'bg-stone-50/90', border: 'border-stone-400', badge: 'bg-stone-600' },
      cyan: { bg: 'bg-neutral-50/90', border: 'border-neutral-400', badge: 'bg-neutral-600' },
      amber: { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' },
      emerald: { bg: 'bg-stone-50/90', border: 'border-stone-400', badge: 'bg-stone-600' },
      violet: { bg: 'bg-neutral-50/90', border: 'border-neutral-400', badge: 'bg-neutral-600' },
      rose: { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' },
      sky: { bg: 'bg-stone-50/90', border: 'border-stone-400', badge: 'bg-stone-600' },
      lime: { bg: 'bg-neutral-50/90', border: 'border-neutral-400', badge: 'bg-neutral-600' },
      fuchsia: { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' },
      slate: { bg: 'bg-stone-50/90', border: 'border-stone-400', badge: 'bg-stone-600' },
      stone: { bg: 'bg-neutral-50/90', border: 'border-neutral-400', badge: 'bg-neutral-600' },
    };
    return colorMap[speakerColor] || { bg: 'bg-slate-50/90', border: 'border-slate-400', badge: 'bg-slate-600' };
  };

  return (
    <>
      {selectedSpeaker && (
        <div className="mb-6 p-4 bg-muted/50 rounded-lg">
          <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">
            Tracks by {selectedSpeaker.name}
          </h3>
          <p className="text-sm text-muted-foreground font-poppins">{selectedSpeaker.specialty}</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2 font-poppins"
            onClick={onBackToSpeakers}
          >
            Back to Speakers
          </Button>
        </div>
      )}
      
      <div className="space-y-3">
        {tracks.map((track) => {
          // Use speaker color theme instead of topic colors for consistency
          const themeColors = speakerData 
            ? getSpeakerThemeColors(speakerData.color)
            : getSpeakerThemeColors('slate');
          
          return (
            <AudioPlayer
              key={track.id}
              track={track}
              isPlaying={playingTrack === track.id}
              onTogglePlay={() => onTrackPlay(track.id)}
              themeColors={themeColors}
            />
          );
        })}
      </div>
    </>
  );
};

export default TracksTab;