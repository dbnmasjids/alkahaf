import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AudioWave from "./AudioWave";
import type { AudioTrack } from "@/data/siteContent";

interface AudioPlayerProps {
  track: AudioTrack;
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
  const hasAudioSource = Boolean(track.audio_file_url);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudioSource) {
      return;
    }

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const updateDuration = () => {
      setDuration(audio.duration || 0);
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
    };
  }, [hasAudioSource, track.audio_file_url]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudioSource) {
      return;
    }

    if (isPlaying) {
      void audio.play();
    } else {
      audio.pause();
    }
  }, [hasAudioSource, isPlaying]);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || !isFinite(audio.duration)) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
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
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={`group hover:shadow-hover transition-all duration-300 border-2 ${themeColors.border} ${themeColors.bg} shadow-lg rounded-lg p-4 md:p-6`}
    >
      {hasAudioSource && (
        <audio
          ref={audioRef}
          src={encodeURI(track.audio_file_url as string)}
          preload="metadata"
          crossOrigin="anonymous"
        />
      )}

      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-medium text-foreground leading-tight font-poppins flex-1">
            {track.title}
          </h4>
          <span className="text-sm text-muted-foreground font-poppins flex-shrink-0">
            {track.duration}
          </span>
        </div>

        <p className="text-sm text-muted-foreground font-poppins leading-relaxed">
          {track.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Badge
            variant="outline"
            className={`border-2 ${themeColors.border} ${themeColors.badge.replace("bg-", "text-")} bg-transparent w-fit`}
          >
            {track.speaker}
          </Badge>
          <Badge className={`${themeColors.badge} text-white border-2 ${themeColors.border} w-fit`}>
            {track.topic}
          </Badge>
          {!hasAudioSource && (
            <Badge variant="secondary" className="w-fit">
              Audio link coming soon
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            className="flex-shrink-0 rounded-full border-2 border-muted-foreground/20 hover:border-muted-foreground/40 w-10 h-10"
            onClick={onTogglePlay}
            disabled={!hasAudioSource}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-dark-red" />
            ) : (
              <Play className="h-4 w-4 text-dark-red" />
            )}
          </Button>

          <div className="flex-1 min-w-0">
            <div className="space-y-1">
              <div
                className={`w-full bg-muted rounded-full h-2 ${hasAudioSource ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
                onClick={hasAudioSource ? handleProgressClick : undefined}
              >
                <div
                  className="bg-green-900 h-2 rounded-full transition-all duration-300"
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
            <AudioWave isPlaying={hasAudioSource && isPlaying} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
