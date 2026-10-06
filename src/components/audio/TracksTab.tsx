import { Button } from "@/components/ui/button";
import type { AudioTrack, Speaker } from "@/data/siteContent";
import AudioPlayer, { type SpeakerTheme } from "./AudioPlayer";

interface TracksTabProps {
  selectedSpeaker: Speaker | null;
  tracks: AudioTrack[];
  playingTrack: number | null;
  onBackToSpeakers: () => void;
  onTrackPlay: (trackId: number | null) => void;
}

/** Full class names only: Tailwind can't see classes assembled at runtime. */
const speakerThemes: Record<Speaker["color"], SpeakerTheme> = {
  slate: { bg: "bg-slate-50/90", border: "border-slate-400", badge: "bg-slate-700", text: "text-slate-700" },
  stone: { bg: "bg-stone-50/90", border: "border-stone-400", badge: "bg-stone-700", text: "text-stone-700" },
  neutral: { bg: "bg-neutral-50/90", border: "border-neutral-400", badge: "bg-neutral-700", text: "text-neutral-700" },
  gray: { bg: "bg-gray-50/90", border: "border-gray-400", badge: "bg-gray-700", text: "text-gray-700" },
  zinc: { bg: "bg-zinc-50/90", border: "border-zinc-400", badge: "bg-zinc-700", text: "text-zinc-700" },
};

const TracksTab = ({
  selectedSpeaker,
  tracks,
  playingTrack,
  onBackToSpeakers,
  onTrackPlay,
}: TracksTabProps) => {
  const themeColors = speakerThemes[selectedSpeaker?.color ?? "slate"];

  return (
    <>
      {selectedSpeaker && (
        <div className="mb-6 p-4 bg-muted/50 rounded-lg">
          <h2 className="text-lg font-semibold text-foreground mb-2">
            Tracks by {selectedSpeaker.name}
          </h2>
          <p className="text-sm text-muted-foreground">{selectedSpeaker.specialty}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={onBackToSpeakers}
          >
            Back to Speakers
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {tracks.map((track) => (
          <AudioPlayer
            key={track.id}
            track={track}
            isPlaying={playingTrack === track.id}
            onTogglePlay={() => onTrackPlay(playingTrack === track.id ? null : track.id)}
            themeColors={themeColors}
          />
        ))}
      </div>
    </>
  );
};

export default TracksTab;
