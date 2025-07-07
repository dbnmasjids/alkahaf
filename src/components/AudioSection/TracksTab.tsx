
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Clock } from "lucide-react";
import AudioWave from "./AudioWave";

interface Track {
  id: number;
  title: string;
  speaker: string;
  speakerId: number;
  duration: string;
  topic: string;
  description: string;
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
    const colors: { [key: string]: { bg: string; border: string } } = {
      'Hadith': { bg: 'bg-blue-100/70', border: 'border-blue-500' },
      'Tafsir': { bg: 'bg-green-100/70', border: 'border-green-500' },
      'Youth Guidance': { bg: 'bg-purple-100/70', border: 'border-purple-500' },
      'Islamic Ethics': { bg: 'bg-orange-100/70', border: 'border-orange-500' },
      'Quran Recitation': { bg: 'bg-emerald-100/70', border: 'border-emerald-500' },
      'Islamic Finance': { bg: 'bg-teal-100/70', border: 'border-teal-500' },
      'Spirituality': { bg: 'bg-indigo-100/70', border: 'border-indigo-500' },
      'Fiqh': { bg: 'bg-rose-100/70', border: 'border-rose-500' },
      'Islamic History': { bg: 'bg-amber-100/70', border: 'border-amber-500' },
      'Prayer & Worship': { bg: 'bg-cyan-100/70', border: 'border-cyan-500' },
      'Family & Society': { bg: 'bg-pink-100/70', border: 'border-pink-500' },
      'Contemporary Issues': { bg: 'bg-slate-100/70', border: 'border-slate-500' },
      'Spiritual Development': { bg: 'bg-violet-100/70', border: 'border-violet-500' }
    };
    return colors[topic] || { bg: 'bg-gray-100/70', border: 'border-gray-500' };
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
          const { bg, border } = getTopicColors(track.topic);
          return (
            <Card key={track.id} className={`group hover:shadow-hover transition-all duration-300 border-[3px] ${border} ${bg}`}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="flex-shrink-0"
                    onClick={() => onTrackPlay(track.id)}
                  >
                    {playingTrack === track.id ? (
                      <Pause className="h-4 w-4 text-dark-red" />
                    ) : (
                      <Play className="h-4 w-4 text-dark-red" />
                    )}
                  </Button>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground truncate font-poppins">{track.title}</h4>
                      <span className="text-sm text-muted-foreground flex items-center gap-1 font-poppins">
                        <Clock className="h-3 w-3" />
                        {track.duration}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3 font-poppins">{track.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground font-poppins">
                        <span>{track.speaker}</span>
                        <span>•</span>
                        <span>{track.topic}</span>
                      </div>
                      
                      <AudioWave isPlaying={playingTrack === track.id} />
                    </div>
                    
                    {playingTrack === track.id && (
                      <div className="mt-3 w-full bg-muted rounded-full h-1">
                        <div className="bg-dark-red h-1 rounded-full w-1/3 transition-all duration-1000"></div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
};

export default TracksTab;
