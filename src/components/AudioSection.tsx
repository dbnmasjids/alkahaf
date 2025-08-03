import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Play, Pause, Clock, User, Users, Music } from "lucide-react";
import { useState } from "react";
import AudioControlPanel from "./AudioSection/AudioControlPanel";

const AudioSection = () => {
  const [activeTab, setActiveTab] = useState("speakers");
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [playingTrack, setPlayingTrack] = useState(null);
  const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
  const [backgroundSettings, setBackgroundSettings] = useState({
    enabled: false,
    image: "",
    opacity: 0.3
  });

  const speakers = [
    { id: 1, name: "Moulana Imraan Kajee", tracks: 12, specialty: "Hadith & Fiqh", initials: "MIK", color: "from-slate-600 to-slate-700" },
    { id: 2, name: "Moulana Moosa Kajee", tracks: 15, specialty: "Tafsir & Spirituality", initials: "MMK", color: "from-stone-600 to-stone-700" },
    { id: 3, name: "Moulana Bilal Valli", tracks: 8, specialty: "Youth Guidance", initials: "MBV", color: "from-zinc-600 to-zinc-700" },
    { id: 4, name: "Moulana Ahmed Mohamedy", tracks: 10, specialty: "Islamic Ethics", initials: "MAM", color: "from-gray-600 to-gray-700" },
    { id: 5, name: "Moulana Abdurrahman Lambat", tracks: 7, specialty: "Quran Studies", initials: "MAL", color: "from-neutral-600 to-neutral-700" },
    { id: 6, name: "Moulana Dawood Seedat", tracks: 9, specialty: "Islamic History", initials: "MDS", color: "from-slate-700 to-slate-800" },
    { id: 7, name: "Moulana Ismail Bhayat", tracks: 6, specialty: "Prayer & Worship", initials: "MIB", color: "from-stone-700 to-stone-800" },
    { id: 8, name: "Moulana Abdullah Khan", tracks: 11, specialty: "Family & Society", initials: "MAK", color: "from-zinc-700 to-zinc-800" },
    { id: 9, name: "Moulana Burhaan Mia", tracks: 5, specialty: "Contemporary Issues", initials: "MBM", color: "from-gray-700 to-gray-800" },
    { id: 10, name: "Moulana Abdullah Molvi", tracks: 8, specialty: "Spiritual Development", initials: "MAM", color: "from-neutral-700 to-neutral-800" },
    { id: 11, name: "Mufti Muhammad Desai", tracks: 14, specialty: "Islamic Jurisprudence", initials: "MMD", color: "from-slate-500 to-slate-600" },
    { id: 12, name: "Mufti Radha ul Haq", tracks: 13, specialty: "Fatwa & Legal Issues", initials: "MRH", color: "from-stone-500 to-stone-600" },
    { id: 13, name: "Moulana Ridhwan Kajee", tracks: 9, specialty: "Community Relations", initials: "MRK", color: "from-zinc-500 to-zinc-600" },
    { id: 14, name: "Moulana Shabbir Saloojee", tracks: 7, specialty: "Islamic Philosophy", initials: "MSS", color: "from-gray-500 to-gray-600" },
    { id: 15, name: "Mufti Yusuf Desai", tracks: 12, specialty: "Sharia & Fiqh", initials: "MYD", color: "from-neutral-500 to-neutral-600" },
    { id: 16, name: "Mufti Yaqub Vally", tracks: 10, specialty: "Islamic Finance", initials: "MYV", color: "from-slate-800 to-slate-900" },
    { id: 17, name: "Qari Ismail Desai", tracks: 16, specialty: "Quran Recitation", initials: "QID", color: "from-stone-800 to-stone-900" },
    { id: 18, name: "Mufti Ebrahim Salejee", tracks: 11, specialty: "Hadith & Sunnah", initials: "MES", color: "from-zinc-800 to-zinc-900" }
  ];

  const [audioTracks, setAudioTracks] = useState([
    {
      id: 1,
      title: "The Importance of Sunnah in Daily Life",
      speaker: "Moulana Imraan Kajee",
      speakerId: 1,
      duration: "28:15",
      topic: "Hadith",
      description: "Understanding the role of prophetic traditions in modern Muslim life"
    },
    {
      id: 2,
      title: "Tafsir of Surah Al-Mulk",
      speaker: "Moulana Moosa Kajee", 
      speakerId: 2,
      duration: "42:30",
      topic: "Tafsir",
      description: "Deep exploration of the chapter of sovereignty in the Quran"
    },
    {
      id: 3,
      title: "Youth and Islamic Identity",
      speaker: "Moulana Bilal Valli",
      speakerId: 3,
      duration: "35:20",
      topic: "Youth Guidance",
      description: "Navigating modern challenges while maintaining Islamic values"
    },
    {
      id: 4,
      title: "Ethics in Business and Trade",
      speaker: "Moulana Ahmed Mohamedy",
      speakerId: 4,
      duration: "31:45",
      topic: "Islamic Ethics",
      description: "Principles of honest trade and business in Islamic teachings"
    },
    {
      id: 5,
      title: "Beautiful Recitation of Surah Ar-Rahman",
      speaker: "Qari Ismail Desai",
      speakerId: 17,
      duration: "15:30",
      topic: "Quran Recitation",
      description: "Melodious recitation of the chapter of the Most Merciful"
    },
    {
      id: 6,
      title: "Islamic Finance and Modern Banking",
      speaker: "Mufti Yaqub Vally",
      speakerId: 16,
      duration: "38:25",
      topic: "Islamic Finance",
      description: "Understanding halal and haram in contemporary financial systems"
    }
  ]);

  const handleSpeakerClick = (speaker) => {
    setSelectedSpeaker(speaker);
    setActiveTab("tracks");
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

  const AudioWave = ({ isPlaying }) => (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1 bg-dark-red rounded-full transition-all duration-200 ${
            isPlaying 
              ? `animate-pulse h-${3 + (i % 3)}`
              : 'h-2'
          }`}
          style={{
            animationDelay: `${i * 0.1}s`
          }}
        />
      ))}
    </div>
  );

  return (
    <section 
      id="audio" 
      className="py-20 bg-background border-b-[3px] border-border cursor-pointer"
      onDoubleClick={() => setIsControlPanelOpen(true)}
    >
      <div className="container mx-auto px-4">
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {speakers.map((speaker) => (
                <Card 
                  key={speaker.id} 
                  className="group hover:shadow-hover transition-all duration-300 cursor-pointer border-[1px] hover:border-primary/30"
                  onClick={() => handleSpeakerClick(speaker)}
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
          </TabsContent>
          
          <TabsContent value="tracks" className="space-y-6">
            {selectedSpeaker && (
              <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Tracks by {selectedSpeaker.name}
                </h3>
                <p className="text-sm text-muted-foreground">{selectedSpeaker.specialty}</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => {
                    setSelectedSpeaker(null);
                    setActiveTab("speakers");
                  }}
                >
                  Back to Speakers
                </Button>
              </div>
            )}
            
            <div className="space-y-3">
              {getFilteredTracks().map((track) => (
                <Card key={track.id} className="group hover:shadow-hover transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="flex-shrink-0"
                        onClick={() => handleTrackPlay(track.id)}
                      >
                        {playingTrack === track.id ? (
                          <Pause className="h-4 w-4 text-dark-red" />
                        ) : (
                          <Play className="h-4 w-4 text-dark-red" />
                        )}
                      </Button>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-foreground truncate">{track.title}</h4>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {track.duration}
                          </span>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">{track.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{track.speaker}</span>
                            <span>•</span>
                            <span>{track.topic}</span>
                          </div>
                          
                          <AudioWave isPlaying={playingTrack === track.id} />
                        </div>
                        
                        {playingTrack === track.id && (
                          <div className="mt-3 w-full bg-muted rounded-full h-1">
                            <div className="bg-dark-red h-1 rounded-full w-1/3 transition-all duration-1000"></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <AudioControlPanel
          isOpen={isControlPanelOpen}
          onClose={() => setIsControlPanelOpen(false)}
          onAddAudio={handleAddAudio}
          backgroundSettings={backgroundSettings}
          onBackgroundSettingsChange={setBackgroundSettings}
          speakerImage=""
          onSpeakerImageChange={() => {}}
          displayMode="home"
          onDisplayModeChange={() => {}}
        />
      </div>
    </section>
  );
};

export default AudioSection;
