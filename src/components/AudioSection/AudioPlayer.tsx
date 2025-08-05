import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AudioWave from './AudioWave';

interface AudioPlayerProps {
  track: {
    id: number;
    title: string;
    speaker: string;
    duration: string;
    topic: string;
    description: string;
    audio_file_url?: string;
  };
  isPlaying: boolean;
  onTogglePlay: () => void;
  themeColors: {
    bg: string;
    border: string;
    badge: string;
  };
}

const AudioPlayer = ({ track, isPlaying, onTogglePlay, themeColors }: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const updateDuration = () => {
      setDuration(audio.duration);
    };

    const handleError = () => {
      console.error('Audio error for track:', track.title, 'URL:', track.audio_file_url);
      setAudioError(true);
    };

    const handleCanPlay = () => {
      setAudioError(false);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [track.audio_file_url, track.title]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || !isFinite(audio.duration)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const newTime = percentage * audio.duration;
    
    if (isFinite(newTime)) {
      audio.currentTime = newTime;
      setCurrentTime(newTime);
      setProgress(percentage * 100);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`group hover:shadow-hover transition-all duration-300 border-2 ${themeColors.border} ${themeColors.bg} shadow-lg rounded-lg p-4 md:p-6`}>
      <audio 
        ref={audioRef} 
        src={track.audio_file_url ? encodeURI(track.audio_file_url) : `https://www.soundjay.com/misc/sounds/bell-ringing-05.wav`}
        preload="metadata"
        crossOrigin="anonymous"
      />
      
      <div className="space-y-3">
        {/* Header with title and duration */}
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-medium text-foreground leading-tight font-poppins flex-1">
            {track.title}
          </h4>
          <span className="text-sm text-muted-foreground font-poppins flex-shrink-0">
            {track.duration}
          </span>
        </div>
        
        {/* Description */}
        <p className="text-sm text-muted-foreground font-poppins leading-relaxed">
          {track.description}
        </p>
        
        {/* Speaker and Topic badges - stacked on mobile */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Badge 
            variant="outline" 
            className={`border-2 ${themeColors.border} ${themeColors.badge.replace('bg-', 'text-')} bg-transparent hover:${themeColors.bg} w-fit`}
          >
            {track.speaker}
          </Badge>
          <Badge className={`${themeColors.badge} text-white border-2 ${themeColors.border} hover:${themeColors.badge}/90 w-fit`}>
            {track.topic}
          </Badge>
        </div>
        
        {/* Player controls */}
        <div className="flex items-center gap-3">
          <Button 
            size="icon" 
            variant="ghost" 
            className="flex-shrink-0 rounded-full border-2 border-muted-foreground/20 hover:border-muted-foreground/40 w-10 h-10"
            onClick={onTogglePlay}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-dark-red" />
            ) : (
              <Play className="h-4 w-4 text-dark-red" />
            )}
          </Button>
          
          <div className="flex-1 min-w-0">
            {/* Progress Bar */}
            <div className="space-y-1">
              <div 
                className="w-full bg-muted rounded-full h-2 cursor-pointer"
                onClick={handleProgressClick}
              >
                <div 
                  className="bg-green-900 h-2 rounded-full transition-all duration-300 shadow-[0_0_4px_#14532D]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              <div className="flex justify-between text-xs text-muted-foreground font-poppins">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex-shrink-0">
            <AudioWave isPlaying={isPlaying} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;