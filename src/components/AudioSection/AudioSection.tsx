import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { audioTracks, speakers, type Speaker } from "@/data/siteContent";
import { Music, Users } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import SpeakersTab from "./SpeakersTab";
import TracksTab from "./TracksTab";

const trackCountsBySpeaker = audioTracks.reduce<Record<number, number>>((counts, track) => {
  counts[track.speakerId] = (counts[track.speakerId] || 0) + 1;
  return counts;
}, {});

const speakersWithAudio = new Set(
  audioTracks.filter((track) => track.audioFileUrl).map((track) => track.speakerId)
);

const AudioSection = () => {
  const [activeTab, setActiveTab] = useState("speakers");
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const changeTab = (tab: string) => {
    if (tab !== "tracks") {
      setPlayingTrack(null);
    }
    setActiveTab(tab);
    if (sectionRef.current && sectionRef.current.getBoundingClientRect().top < 0) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSpeakerClick = (speaker: Speaker) => {
    setSelectedSpeaker(speaker);
    changeTab("tracks");
  };

  const handleBackToSpeakers = () => {
    setSelectedSpeaker(null);
    changeTab("speakers");
  };

  const filteredTracks = useMemo(() => {
    if (!selectedSpeaker) {
      return audioTracks;
    }

    return audioTracks.filter((track) => track.speakerId === selectedSpeaker.id);
  }, [selectedSpeaker]);

  return (
    <section id="audio" ref={sectionRef} className="scroll-mt-6">
      <Tabs value={activeTab} onValueChange={changeTab} className="w-full">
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
            speakersWithAudio={speakersWithAudio}
            onSpeakerClick={handleSpeakerClick}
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
    </section>
  );
};

export default AudioSection;
