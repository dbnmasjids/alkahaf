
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
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {speakers.map((speaker) => (
        <Card 
          key={speaker.id} 
          className="group hover:shadow-hover transition-all duration-300 cursor-pointer border-[1px] hover:border-primary/30"
          onClick={() => onSpeakerClick(speaker)}
        >
          <CardContent className="p-4">
            <div className={`flex items-center justify-center w-12 h-12 bg-gradient-to-br ${speaker.color} rounded-lg mb-3 text-white font-bold text-sm shadow-md ring-2 ring-white/20`}>
              {speaker.initials}
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm">{speaker.name}</h3>
            <p className="text-xs text-muted-foreground mb-2">{speaker.specialty}</p>
            <p className="text-xs text-muted-foreground">{speaker.tracks} tracks</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SpeakersTab;
