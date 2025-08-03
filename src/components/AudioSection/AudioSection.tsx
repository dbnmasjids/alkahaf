import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Users, Music } from "lucide-react";
import { useState } from "react";
import SpeakersTab from "./SpeakersTab";
import TracksTab from "./TracksTab";
import AudioControlPanel from "./AudioControlPanel";
import { speakers as initialSpeakers, initialAudioTracks } from "./audioData";
import { useDisplayMode } from "@/hooks/useDisplayMode";

const AudioSection = () => {
  const [activeTab, setActiveTab] = useState("speakers");
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [playingTrack, setPlayingTrack] = useState(null);
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
  const [audioTracks, setAudioTracks] = useState(initialAudioTracks);
  const [speakerImage, setSpeakerImage] = useState<string>("/lovable-uploads/808fdc30-37e7-46eb-8dfe-6761b68a681c.png");
  const [backgroundSettings, setBackgroundSettings] = useState({
    enabled: true,
    image: "/lovable-uploads/a2dae7b6-ded1-4c3e-9a37-11417c057e90.png",
    opacity: 0.3
  });
  const { displayModes, updateDisplayMode } = useDisplayMode();

  const speakers = initialSpeakers.map(speaker => ({
    ...speaker,
    image: speakerImage
  }));

  const handleSpeakerClick = (speaker) => {
    setSelectedSpeaker(speaker);
    setActiveTab("tracks");
  };

  const handleBackToSpeakers = () => {
    setSelectedSpeaker(null);
    setActiveTab("speakers");
  };

  const handleTrackPlay = (trackId) => {
    setPlayingTrack(playingTrack === trackId ? null : trackId);
  };

  const handleAddAudio = (audioData) => {
    const newTrack = {
      id: audioTracks.length + 1,
      title: audioData.title,
      speaker: audioData.speaker,
      speakerId: speakers.find(s => s.name === audioData.speaker)?.id || 1,
      duration: audioData.duration,
      topic: audioData.topic,
      description: audioData.description
    };
    setAudioTracks([...audioTracks, newTrack]);
  };

  const getFilteredTracks = () => {
    if (selectedSpeaker) {
      return audioTracks.filter(track => track.speakerId === selectedSpeaker.id);
    }
    return audioTracks;
  };

  const sectionStyle = backgroundSettings.enabled ? {
    backgroundImage: `url(${backgroundSettings.image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    position: 'relative' as const,
  } : {};

  const overlayStyle = backgroundSettings.enabled ? {
    backgroundColor: `rgba(255, 255, 255, ${1 - backgroundSettings.opacity})`,
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  } : {};

  return (
    <section 
      id="audio" 
      className="py-20 bg-background border-b-[3px] border-border cursor-pointer"
      style={sectionStyle}
      onDoubleClick={() => setIsControlPanelOpen(true)}
    >
      {backgroundSettings.enabled && <div style={overlayStyle} />}
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Audio Library
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted Islamic audio advices — wherever you are.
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
              onSpeakerClick={handleSpeakerClick}
            />
          </TabsContent>
          
          <TabsContent value="tracks" className="space-y-6">
            <TracksTab
              selectedSpeaker={selectedSpeaker}
              tracks={getFilteredTracks()}
              playingTrack={playingTrack}
              onBackToSpeakers={handleBackToSpeakers}
              onTrackPlay={handleTrackPlay}
            />
          </TabsContent>
        </Tabs>

        <AudioControlPanel
          isOpen={isControlPanelOpen}
          onClose={() => setIsControlPanelOpen(false)}
          onAddAudio={handleAddAudio}
          backgroundSettings={backgroundSettings}
          onBackgroundSettingsChange={setBackgroundSettings}
          speakerImage={speakerImage}
          onSpeakerImageChange={setSpeakerImage}
          displayMode={displayModes.audio}
          onDisplayModeChange={(mode) => updateDisplayMode('audio', mode)}
        />
      </div>
    </section>
  );
};

export default AudioSection;
