import { Button } from "@/components/ui/button";
import AudioPlayer from "./AudioPlayer";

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
  const getTopicColors = (topic: string) => {
    const colors: { [key: string]: { bg: string; border: string; badge: string } } = {
      'Hadith': { bg: 'bg-blue-50/90', border: 'border-blue-800', badge: 'bg-blue-800' },
      'Tafsir': { bg: 'bg-green-50/90', border: 'border-green-800', badge: 'bg-green-800' },
      'Youth Guidance': { bg: 'bg-purple-50/90', border: 'border-purple-800', badge: 'bg-purple-800' },
      'Islamic Ethics': { bg: 'bg-orange-50/90', border: 'border-orange-800', badge: 'bg-orange-800' },
      'Quran Recitation': { bg: 'bg-emerald-50/90', border: 'border-emerald-800', badge: 'bg-emerald-800' },
      'Islamic Finance': { bg: 'bg-teal-50/90', border: 'border-teal-800', badge: 'bg-teal-800' },
      'Spirituality': { bg: 'bg-indigo-50/90', border: 'border-indigo-800', badge: 'bg-indigo-800' },
      'Fiqh': { bg: 'bg-rose-50/90', border: 'border-rose-800', badge: 'bg-rose-800' },
      'Islamic History': { bg: 'bg-amber-50/90', border: 'border-amber-800', badge: 'bg-amber-800' },
      'Prayer & Worship': { bg: 'bg-cyan-50/90', border: 'border-cyan-800', badge: 'bg-cyan-800' },
      'Family & Society': { bg: 'bg-pink-50/90', border: 'border-pink-800', badge: 'bg-pink-800' },
      'Contemporary Issues': { bg: 'bg-slate-50/90', border: 'border-slate-800', badge: 'bg-slate-800' },
      'Spiritual Development': { bg: 'bg-violet-50/90', border: 'border-violet-800', badge: 'bg-violet-800' }
    };
    return colors[topic] || { bg: 'bg-gray-50/90', border: 'border-gray-800', badge: 'bg-gray-800' };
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
          const themeColors = getTopicColors(track.topic);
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