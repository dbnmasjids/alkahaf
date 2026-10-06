import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DownloadButton from "@/components/shared/DownloadButton";
import AudioWave from "./AudioWave";
import CardWatermark from "./CardWatermark";
import type { AudioTrack } from "@/data/siteContent";

const formatTime = (time: number) => {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export interface SpeakerTheme {
  bg: string;
  border: string;
  badge: string;
  text: string;
}

interface AudioPlayerProps {
  track: AudioTrack;
  isPlaying: boolean;
  onTogglePlay: () => void;
  themeColors: SpeakerTheme;
}

const AudioPlayer = ({ track, isPlaying, onTogglePlay, themeColors }: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const hasAudioSource = Boolean(track.audioFileUrl);
  const progress = duration ? (currentTime / duration) * 100 : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.play().catch((error: DOMException) => {
        if (error.name !== "AbortError") {
          onTogglePlay();
        }
      });
    } else {
      audio.pause();
    }
    // onTogglePlay is recreated by the parent on every render; only react to play state changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  const seekTo = (time: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) {
      return;
    }
    const clamped = Math.min(Math.max(time, 0), duration);
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seekTo(((e.clientX - rect.left) / rect.width) * duration);
  };

  const handleProgressKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10 };
    if (e.key in steps) {
      e.preventDefault();
      seekTo(currentTime + steps[e.key]);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      seekTo(e.key === "Home" ? 0 : duration);
    }
  };

  return (
    <div
      className={`group relative overflow-hidden hover:shadow-hover transition-all duration-300 border-2 ${themeColors.border} ${themeColors.bg} shadow-lg rounded-lg p-4 md:p-6`}
    >
      <CardWatermark className="w-3/4 opacity-25 mix-blend-multiply [mask-image:linear-gradient(to_left,black_35%,transparent)] group-hover:opacity-35 sm:w-1/2" />

      {hasAudioSource && (
        <audio
          ref={audioRef}
          src={encodeURI(track.audioFileUrl ?? "")}
          preload="metadata"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setCurrentTime(0);
            onTogglePlay();
          }}
        />
      )}

      <div className="relative space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-sans font-medium tracking-normal text-foreground leading-tight flex-1">
            {track.title}
          </h3>
          <span className="text-sm text-muted-foreground flex-shrink-0">
            {track.duration}
          </span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {track.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Badge
            variant="outline"
            className={`border-2 ${themeColors.border} ${themeColors.text} bg-transparent w-fit`}
          >
            {track.speaker}
          </Badge>
          <Badge className={`${themeColors.badge} text-white border-2 ${themeColors.border} w-fit`}>
            {track.topic}
          </Badge>
          {track.audioFileUrl ? (
            <DownloadButton
              file={track.audioFileUrl}
              variant="outline"
              size="sm"
              className="h-8 w-fit rounded-full border-gold/50 bg-white/70 px-3 text-xs font-semibold text-foreground hover:border-gold hover:bg-white sm:ml-auto"
              iconClassName="text-gold-deep"
              aria-label={`Download ${track.title}`}
            />
          ) : (
            <Badge variant="secondary" className="w-fit">
              Audio link coming soon
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="icon"
            className="h-11 w-11 flex-shrink-0 rounded-full border border-white/40 bg-gold text-[hsl(215_32%_14%)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_6px_16px_-6px_rgba(0,0,0,0.4),0_0_14px_1px_hsl(38_70%_55%/0.4)] hover:bg-[hsl(38_62%_60%)] disabled:opacity-100"
            onClick={onTogglePlay}
            disabled={!hasAudioSource}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            )}
          </Button>

          <div className="flex-1 min-w-0">
            <div className="space-y-1.5">
              <div
                className={`relative h-2 w-full rounded-full bg-[hsl(215_32%_14%/0.18)] shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${hasAudioSource ? "cursor-pointer" : "cursor-not-allowed"}`}
                onClick={hasAudioSource ? handleProgressClick : undefined}
                onKeyDown={hasAudioSource ? handleProgressKeyDown : undefined}
                role="slider"
                tabIndex={hasAudioSource ? 0 : -1}
                aria-label={`Seek ${track.title}`}
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                aria-valuetext={`${formatTime(currentTime)} of ${duration ? formatTime(duration) : track.duration}`}
                aria-disabled={!hasAudioSource}
              >
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-gold-deep to-gold transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-gold shadow-md transition-all duration-300"
                  style={{ left: `${progress}%` }}
                />
              </div>

              <div className="flex justify-between text-xs font-medium text-foreground/70 tabular-nums">
                <span>{formatTime(currentTime)}</span>
                <span>{duration ? formatTime(duration) : track.duration}</span>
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
