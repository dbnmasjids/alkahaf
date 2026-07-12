import { Card, CardContent } from "@/components/ui/card";
import { audioTracks, type AudioTrack, type Speaker } from "@/data/siteContent";

interface SpeakersTabProps {
  speakers: Speaker[];
  onSpeakerClick: (speaker: Speaker) => void;
  speakerImage?: string;
}

const getBorderColor = (color: string): string => {
  const colorMap: Record<string, string> = {
    slate: "border-slate-400",
    stone: "border-stone-400",
    neutral: "border-neutral-400",
    gray: "border-gray-400",
    zinc: "border-zinc-400",
  };

  return colorMap[color] || "border-slate-400";
};

const getBackgroundColor = (color: string): string => {
  const colorMap: Record<string, string> = {
    slate: "bg-slate-50/80",
    stone: "bg-stone-50/80",
    neutral: "bg-neutral-50/80",
    gray: "bg-gray-50/80",
    zinc: "bg-zinc-50/80",
  };

  return colorMap[color] || "bg-slate-50/80";
};

const getOverlayColor = (color: string): string => {
  const colorMap: Record<string, string> = {
    slate: "bg-slate-200/70",
    stone: "bg-stone-200/70",
    neutral: "bg-neutral-200/70",
    gray: "bg-gray-200/70",
    zinc: "bg-zinc-200/70",
  };

  return colorMap[color] || "bg-slate-200/70";
};

const getGradientColor = (color: string): string => {
  const colorMap: Record<string, string> = {
    slate: "from-slate-500 to-slate-600",
    stone: "from-stone-500 to-stone-600",
    neutral: "from-neutral-500 to-neutral-600",
    gray: "from-gray-500 to-gray-600",
    zinc: "from-zinc-500 to-zinc-600",
  };

  return colorMap[color] || "from-slate-500 to-slate-600";
};

const trackCounts = (speakerName: string, tracks: AudioTrack[]) =>
  tracks.filter((track) => track.speaker === speakerName).length;

const SpeakersTab = ({ speakers, onSpeakerClick, speakerImage }: SpeakersTabProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {speakers.map((speaker) => (
        <Card
          key={speaker.id}
          className={`group hover:shadow-hover transition-all duration-300 cursor-pointer border-2 ${getBorderColor(speaker.color)} ${getBackgroundColor(speaker.color)} hover:border-primary/30 relative overflow-hidden`}
          onClick={() => onSpeakerClick(speaker)}
        >
          {speakerImage && (
            <div className="absolute inset-0">
              <img
                src={speakerImage}
                alt={speaker.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 ${getOverlayColor(speaker.color)}`} />
            </div>
          )}
          <CardContent className="p-4 relative z-10">
            <div
              className={`flex items-center justify-center w-12 h-12 bg-gradient-to-br ${getGradientColor(speaker.color)} rounded-lg mb-3 text-white font-bold text-sm shadow-md ring-2 ring-white/20`}
            >
              {speaker.initials}
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm font-poppins">{speaker.name}</h3>
            <p className="text-xs text-muted-foreground mb-2 font-poppins">{speaker.specialty}</p>
            <p className="text-xs text-muted-foreground font-poppins">
              {trackCounts(speaker.name, audioTracks)} tracks
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SpeakersTab;
