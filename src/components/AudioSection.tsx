import { Card, CardContent } from "@/components/ui/card";
import { Play, Clock, User } from "lucide-react";

const AudioSection = () => {
  const audioTracks = [
    {
      title: "Friday Khutbah: The Importance of Prayer",
      speaker: "Sheikh Abdullah",
      duration: "25:30",
      type: "Khutbah"
    },
    {
      title: "Tafsir of Surah Al-Fatiha",
      speaker: "Dr. Muhammad Ali",
      duration: "45:15",
      type: "Tafsir"
    },
    {
      title: "Youth and Islamic Values",
      speaker: "Ustadh Omar",
      duration: "32:45",
      type: "Lecture"
    }
  ];

  return (
    <section id="audio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Audio Library
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Listen to khutbahs, lectures, and Qur'anic recitations from our scholars
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audioTracks.map((track, index) => (
            <Card key={index} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-center w-16 h-16 bg-dark-red/10 rounded-full mb-4 group-hover:bg-dark-red/20 transition-colors">
                  <Play className="h-8 w-8 text-dark-red" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 font-sf-pro">
                  {track.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {track.speaker}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {track.duration}
                  </div>
                </div>
                <span className="text-xs bg-accent px-2 py-1 rounded-full text-accent-foreground">
                  {track.type}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudioSection;