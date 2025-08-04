import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Grid3X3, List, LayoutGrid } from "lucide-react";
import { useState, useEffect } from "react";
import articlesModern from "@/assets/articles-modern.jpg";
import audioModern from "@/assets/audio-modern.jpg";
import publicationsModern from "@/assets/publications-modern.jpg";
import programsModern from "@/assets/programs-modern.jpg";
import welfareModern from "@/assets/welfare-modern.jpg";
import contactModern from "@/assets/contact-modern.jpg";
import { supabase } from "@/integrations/supabase/client";

type ViewMode = 'icons' | 'cards' | 'tiles';

const QuickAccessSection = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [counts, setCounts] = useState({
    articles: 0,
    publications: 0,
    audioTracks: 0
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [articlesRes, publicationsRes, audioRes] = await Promise.all([
          supabase.from('articles').select('id', { count: 'exact', head: true }),
          supabase.from('publications').select('id', { count: 'exact', head: true }),
          supabase.from('audio_tracks').select('id', { count: 'exact', head: true })
        ]);

        setCounts({
          articles: articlesRes.count || 0,
          publications: publicationsRes.count || 0,
          audioTracks: audioRes.count || 0
        });
      } catch (error) {
        console.error('Error fetching counts:', error);
      }
    };

    fetchCounts();
  }, []);
  
  const quickAccessItems = [
    {
      image: articlesModern,
      title: "Articles",
      description: `In-depth Islamic articles and scholarly insights (${counts.articles} items)`,
      href: "#articles",
      id: "articles",
      bgColor: "from-emerald-400 to-emerald-600"
    },
    {
      image: audioModern,
      title: "Audio",
      description: `Khutbahs, lectures, and Qur'anic recitations (${counts.audioTracks} tracks)`,
      href: "#audio",
      id: "audio",
      bgColor: "from-orange-400 to-yellow-500"
    },
    {
      image: publicationsModern,
      title: "Publications",
      description: `Books, booklets, and Islamic literature (${counts.publications} ebooks)`,
      href: "#publications",
      id: "publications",
      bgColor: "from-blue-400 to-blue-600"
    },
    {
      image: programsModern,
      title: "Programs",
      description: "Educational events and community activities",
      href: "#programs",
      id: "programs",
      bgColor: "from-purple-400 to-purple-600"
    },
    {
      image: welfareModern,
      title: "Welfare",
      description: "Charitable projects and community support",
      href: "#welfare",
      id: "welfare",
      bgColor: "from-pink-400 to-pink-600"
    },
    {
      image: contactModern,
      title: "Contact",
      description: "Get in touch with our team",
      href: "#contact",
      id: "contact",
      bgColor: "from-indigo-400 to-indigo-600"
    }
  ];

  const handleCardClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderIconsView = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {quickAccessItems.map((item) => (
        <div 
          key={item.title}
          onClick={() => handleCardClick(item.id)}
          className="group cursor-pointer text-center"
        >
          <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl overflow-hidden mb-4 group-hover:scale-110 transition-transform duration-200 shadow-elegant mx-auto">
            <img 
              src={item.image} 
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/40"></div>
            <span className="absolute text-white text-xs font-semibold">{item.title}</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground font-sf-pro">
            {item.title}
          </h3>
        </div>
      ))}
    </div>
  );

  const renderCardsView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {quickAccessItems.map((item) => (
        <Card 
          key={item.title}
          onClick={() => handleCardClick(item.id)}
          className="group hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer border-border/50 hover:border-primary/20 overflow-hidden"
        >
          <CardContent className="p-0">
            <div className="relative h-32 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/50"></div>
              <div className="absolute bottom-2 left-2">
                <h3 className="text-lg font-semibold text-white font-sf-pro">
                  {item.title}
                </h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderTilesView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {quickAccessItems.map((item) => (
        <Card 
          key={item.title}
          onClick={() => handleCardClick(item.id)}
          className="group hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer border-border/50 hover:border-primary/20 overflow-hidden"
        >
          <CardContent className="p-0">
            <div className="flex">
              <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/50"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-semibold">
                  {item.title}
                </span>
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2 font-sf-pro">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Explore Our Resources
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover a comprehensive collection of Islamic knowledge, from scholarly articles to community programs
          </p>
        </div>
        
        <div className="flex justify-center items-center gap-2 mb-12">
          <Button
            variant={viewMode === 'icons' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('icons')}
            className="flex items-center gap-2"
          >
            <Grid3X3 className="h-4 w-4" />
            Icons
          </Button>
          <Button
            variant={viewMode === 'cards' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('cards')}
            className="flex items-center gap-2"
          >
            <LayoutGrid className="h-4 w-4" />
            Cards
          </Button>
          <Button
            variant={viewMode === 'tiles' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('tiles')}
            className="flex items-center gap-2"
          >
            <List className="h-4 w-4" />
            Tiles
          </Button>
        </div>
        
        {viewMode === 'icons' && renderIconsView()}
        {viewMode === 'cards' && renderCardsView()}
        {viewMode === 'tiles' && renderTilesView()}
      </div>
    </section>
  );
};

export default QuickAccessSection;