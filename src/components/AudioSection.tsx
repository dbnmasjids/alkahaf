import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Play, Clock, User, Users, BookOpen } from "lucide-react";

const AudioSection = () => {
  const speakers = [
    { name: "Sheikh Abdullah", tracks: 15, specialty: "Khutbah & Fiqh" },
    { name: "Dr. Muhammad Ali", tracks: 8, specialty: "Tafsir & Hadith" },
    { name: "Ustadh Omar", tracks: 12, specialty: "Youth & Modern Issues" },
    { name: "Sheikh Fatima", tracks: 6, specialty: "Women's Perspectives" }
  ];

  const topics = [
    { name: "Tafsir", tracks: 25, description: "Quranic Exegesis" },
    { name: "Khutbah", tracks: 18, description: "Friday Sermons" },
    { name: "Youth Topics", tracks: 12, description: "Modern Islamic Guidance" },
    { name: "Hadith Studies", tracks: 15, description: "Prophetic Traditions" }
  ];

  const audioTracks = [
    {
      title: "Friday Khutbah: The Importance of Prayer",
      speaker: "Sheikh Abdullah",
      duration: "25:30",
      topic: "Khutbah"
    },
    {
      title: "Tafsir of Surah Al-Fatiha",
      speaker: "Dr. Muhammad Ali", 
      duration: "45:15",
      topic: "Tafsir"
    },
    {
      title: "Youth and Islamic Values",
      speaker: "Ustadh Omar",
      duration: "32:45",
      topic: "Youth Topics"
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
        
        <Tabs defaultValue="speakers" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="speakers" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Speakers
            </TabsTrigger>
            <TabsTrigger value="topics" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Topics
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="speakers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {speakers.map((speaker, index) => (
                <Card key={index} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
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
            
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Track List</h3>
              <div className="space-y-3">
                {audioTracks.map((track, index) => (
                  <Card key={index} className="group hover:shadow-hover transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Button size="icon" variant="ghost" className="flex-shrink-0">
                          <Play className="h-4 w-4 text-dark-red" />
                        </Button>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate">{track.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{track.speaker}</span>
                            <span>{track.duration}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="topics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {topics.map((topic, index) => (
                <Card key={index} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-dark-red/10 rounded-full mb-3">
                      <BookOpen className="h-6 w-6 text-dark-red" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{topic.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{topic.description}</p>
                    <p className="text-xs text-muted-foreground">{topic.tracks} tracks</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Track List</h3>
              <div className="space-y-3">
                {audioTracks.map((track, index) => (
                  <Card key={index} className="group hover:shadow-hover transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Button size="icon" variant="ghost" className="flex-shrink-0">
                          <Play className="h-4 w-4 text-dark-red" />
                        </Button>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate">{track.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{track.topic}</span>
                            <span>{track.duration}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default AudioSection;