import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { audioTracks, speakers, type Speaker } from "@/data/siteContent";
import { Music, Users } from "lucide-react";
import { useMemo, useState } from "react";
import SpeakersTab from "./SpeakersTab";
import TracksTab from "./TracksTab";

const AudioSection = () => {
  const [activeTab, setActiveTab] = useState("speakers");
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);

  const handleSpeakerClick = (speaker: Speaker) => {
    setSelectedSpeaker(speaker);
    setActiveTab("tracks");
  };

  const handleBackToSpeakers = () => {
    setSelectedSpeaker(null);
    setPlayingTrack(null);
    setActiveTab("speakers");
  };

  const filteredTracks = useMemo(() => {
    if (!selectedSpeaker) {
      return audioTracks;
    }

    return audioTracks.filter((track) => track.speakerId === selectedSpeaker.id);
  }, [selectedSpeaker]);

  const trackCountsBySpeaker = useMemo(
    () =>
      audioTracks.reduce<Record<number, number>>((counts, track) => {
        counts[track.speakerId] = (counts[track.speakerId] || 0) + 1;
        return counts;
      }, {}),
    []
  );

  return (
    <section
      id="audio"
      className="py-20 bg-background border-b-[3px] border-border"
      style={{
        backgroundImage: "url(/lovable-uploads/a2dae7b6-ded1-4c3e-9a37-11417c057e90.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-white/70">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
              Audio Library
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse our audio collection now. Streaming and external download links can be added later.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="speakers" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Speakers
              </TabsTrigger>
              <TabsTrigger value="tracks" className="flex items-center gap-2">
                <Music className="h-4 w-4" />
                Tracks
              </TabsTrigger>
            </TabsList>

            <TabsContent value="speakers" className="space-y-6">
              <SpeakersTab
                speakers={speakers}
                trackCountsBySpeaker={trackCountsBySpeaker}
                onSpeakerClick={handleSpeakerClick}
                speakerImage="/lovable-uploads/808fdc30-37e7-46eb-8dfe-6761b68a681c.png"
              />
            </TabsContent>

            <TabsContent value="tracks" className="space-y-6">
              <TracksTab
                selectedSpeaker={selectedSpeaker}
                tracks={filteredTracks}
                playingTrack={playingTrack}
                onBackToSpeakers={handleBackToSpeakers}
                onTrackPlay={setPlayingTrack}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default AudioSection;
