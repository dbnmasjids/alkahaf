
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    const colors: { [key: string]: { bg: string; border: string; badge: string } } = {
      'Hadith': { bg: 'bg-blue-50/80', border: 'border-blue-700/80', badge: 'bg-blue-700' },
      'Tafsir': { bg: 'bg-green-50/80', border: 'border-green-700/80', badge: 'bg-green-700' },
      'Youth Guidance': { bg: 'bg-purple-50/80', border: 'border-purple-700/80', badge: 'bg-purple-700' },
      'Islamic Ethics': { bg: 'bg-orange-50/80', border: 'border-orange-700/80', badge: 'bg-orange-700' },
      'Quran Recitation': { bg: 'bg-emerald-50/80', border: 'border-emerald-700/80', badge: 'bg-emerald-700' },
      'Islamic Finance': { bg: 'bg-teal-50/80', border: 'border-teal-700/80', badge: 'bg-teal-700' },
      'Spirituality': { bg: 'bg-indigo-50/80', border: 'border-indigo-700/80', badge: 'bg-indigo-700' },
      'Fiqh': { bg: 'bg-rose-50/80', border: 'border-rose-700/80', badge: 'bg-rose-700' },
      'Islamic History': { bg: 'bg-amber-50/80', border: 'border-amber-700/80', badge: 'bg-amber-700' },
      'Prayer & Worship': { bg: 'bg-cyan-50/80', border: 'border-cyan-700/80', badge: 'bg-cyan-700' },
      'Family & Society': { bg: 'bg-pink-50/80', border: 'border-pink-700/80', badge: 'bg-pink-700' },
      'Contemporary Issues': { bg: 'bg-slate-50/80', border: 'border-slate-700/80', badge: 'bg-slate-700' },
      'Spiritual Development': { bg: 'bg-violet-50/80', border: 'border-violet-700/80', badge: 'bg-violet-700' }
    };
    return colors[topic] || { bg: 'bg-gray-50/80', border: 'border-gray-700/80', badge: 'bg-gray-700' };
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
          const { bg, border, badge } = getTopicColors(track.topic);
          return (
            <Card key={track.id} className={`group hover:shadow-hover transition-all duration-300 border-[3px] ${border} ${bg} shadow-lg`}>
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
                        <Badge className={`${badge} text-white border-0 hover:${badge}/90`}>
                          {track.topic}
                        </Badge>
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
