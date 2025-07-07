
import { Card, CardContent } from "@/components/ui/card";

interface Speaker {
  id: number;
  name: string;
  tracks: number;
  specialty: string;
  initials: string;
  color: string;
}

interface SpeakersTabProps {
  speakers: Speaker[];
  onSpeakerClick: (speaker: Speaker) => void;
}

const SpeakersTab = ({ speakers, onSpeakerClick }: SpeakersTabProps) => {
  const getBorderColor = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'from-slate-600 to-slate-700': 'border-slate-400',
      'from-stone-600 to-stone-700': 'border-stone-400',
      'from-zinc-600 to-zinc-700': 'border-zinc-400',
      'from-gray-600 to-gray-700': 'border-gray-400',
      'from-neutral-600 to-neutral-700': 'border-neutral-400',
      'from-slate-700 to-slate-800': 'border-slate-400',
      'from-stone-700 to-stone-800': 'border-stone-400',
      'from-zinc-700 to-zinc-800': 'border-zinc-400',
      'from-gray-700 to-gray-800': 'border-gray-400',
      'from-neutral-700 to-neutral-800': 'border-neutral-400',
      'from-slate-500 to-slate-600': 'border-slate-400',
      'from-stone-500 to-stone-600': 'border-stone-400',
      'from-zinc-500 to-zinc-600': 'border-zinc-400',
      'from-gray-500 to-gray-600': 'border-gray-400',
      'from-neutral-500 to-neutral-600': 'border-neutral-400',
      'from-slate-800 to-slate-900': 'border-slate-400',
      'from-stone-800 to-stone-900': 'border-stone-400',
      'from-zinc-800 to-zinc-900': 'border-zinc-400'
    };
    return colorMap[color] || 'border-gray-400';
  };

  const getBackgroundColor = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'from-slate-600 to-slate-700': 'bg-slate-50',
      'from-stone-600 to-stone-700': 'bg-stone-50',
      'from-zinc-600 to-zinc-700': 'bg-zinc-50',
      'from-gray-600 to-gray-700': 'bg-gray-50',
      'from-neutral-600 to-neutral-700': 'bg-neutral-50',
      'from-slate-700 to-slate-800': 'bg-slate-50',
      'from-stone-700 to-stone-800': 'bg-stone-50',
      'from-zinc-700 to-zinc-800': 'bg-zinc-50',
      'from-gray-700 to-gray-800': 'bg-gray-50',
      'from-neutral-700 to-neutral-800': 'bg-neutral-50',
      'from-slate-500 to-slate-600': 'bg-slate-50',
      'from-stone-500 to-stone-600': 'bg-stone-50',
      'from-zinc-500 to-zinc-600': 'bg-zinc-50',
      'from-gray-500 to-gray-600': 'bg-gray-50',
      'from-neutral-500 to-neutral-600': 'bg-neutral-50',
      'from-slate-800 to-slate-900': 'bg-slate-50',
      'from-stone-800 to-stone-900': 'bg-stone-50',
      'from-zinc-800 to-zinc-900': 'bg-zinc-50'
    };
    return colorMap[color] || 'bg-gray-50';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {speakers.map((speaker) => (
        <Card 
          key={speaker.id} 
          className={`group hover:shadow-hover transition-all duration-300 cursor-pointer border-[3px] ${getBorderColor(speaker.color)} ${getBackgroundColor(speaker.color)} hover:border-primary/30`}
          onClick={() => onSpeakerClick(speaker)}
        >
          <CardContent className="p-4">
            <div className={`flex items-center justify-center w-12 h-12 bg-gradient-to-br ${speaker.color} rounded-lg mb-3 text-white font-bold text-sm shadow-md ring-2 ring-white/20`}>
              {speaker.initials}
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm font-poppins">{speaker.name}</h3>
            <p className="text-xs text-muted-foreground mb-2 font-poppins">{speaker.specialty}</p>
            <p className="text-xs text-muted-foreground font-poppins">{speaker.tracks} tracks</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SpeakersTab;
