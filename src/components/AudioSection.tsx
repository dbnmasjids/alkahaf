import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Play, Pause, Clock, User, Users, Music } from "lucide-react";
import { useState } from "react";

const AudioSection = () => {
  const [activeTab, setActiveTab] = useState("speakers");
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [playingTrack, setPlayingTrack] = useState(null);

  const speakers = [
    { id: 1, name: "Sheikh Abdullah", tracks: 15, specialty: "Khutbah & Fiqh" },
    { id: 2, name: "Dr. Muhammad Ali", tracks: 8, specialty: "Tafsir & Hadith" },
    { id: 3, name: "Ustadh Omar", tracks: 12, specialty: "Youth & Modern Issues" },
    { id: 4, name: "Sheikh Fatima", tracks: 6, specialty: "Women's Perspectives" }
  ];

  const audioTracks = [
    {
      id: 1,
      title: "Friday Khutbah: The Importance of Prayer",
      speaker: "Sheikh Abdullah",
      speakerId: 1,
      duration: "25:30",
      topic: "Khutbah",
      description: "A comprehensive discussion on the significance of prayer in Islam"
    },
    {
      id: 2,
      title: "Tafsir of Surah Al-Fatiha",
      speaker: "Dr. Muhammad Ali", 
      speakerId: 2,
      duration: "45:15",
      topic: "Tafsir",
      description: "Deep dive into the meanings of the opening chapter of the Quran"
    },
    {
      id: 3,
      title: "Youth and Islamic Values",
      speaker: "Ustadh Omar",
      speakerId: 3,
      duration: "32:45",
      topic: "Youth Topics",
      description: "Guidance for young Muslims navigating modern challenges"
    },
    {
      id: 4,
      title: "The Power of Patience in Islam",
      speaker: "Sheikh Abdullah",
      speakerId: 1,
      duration: "28:20",
      topic: "Khutbah",
      description: "Understanding sabr (patience) through Islamic teachings"
    },
    {
      id: 5,
      title: "Women in Early Islamic History",
      speaker: "Sheikh Fatima",
      speakerId: 4,
      duration: "38:45",
      topic: "Women's Perspectives",
      description: "Stories of influential women in Islamic history"
    },
    {
      id: 6,
      title: "Hadith on Brotherhood",
      speaker: "Dr. Muhammad Ali",
      speakerId: 2,
      duration: "35:10",
      topic: "Hadith",
      description: "Prophetic traditions on maintaining strong bonds with fellow Muslims"
    }
  ];

  const handleSpeakerClick = (speaker) => {
    setSelectedSpeaker(speaker);
    setActiveTab("tracks");
  };

  const handleTrackPlay = (trackId) => {
    setPlayingTrack(playingTrack === trackId ? null : trackId);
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
    <section id="audio" className="py-20 bg-background border-b-[3px] border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Audio Library
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Listen to khutbahs, lectures, and Qur'anic recitations from our scholars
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {speakers.map((speaker) => (
                <Card 
                  key={speaker.id} 
                  className="group hover:shadow-hover transition-all duration-300 cursor-pointer"
                  onClick={() => handleSpeakerClick(speaker)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-dark-red/10 rounded-full mb-3">
                      <User className="h-6 w-6 text-dark-red" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{speaker.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{speaker.specialty}</p>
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
      </div>
    </section>
  );
};

export default AudioSection;