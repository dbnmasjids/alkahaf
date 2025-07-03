import { Card, CardContent } from "@/components/ui/card";
import articlesIcon from "@/assets/articles-icon.png";
import audioIcon from "@/assets/audio-icon.png";
import publicationsIcon from "@/assets/publications-icon.png";
import programsIcon from "@/assets/programs-icon.png";
import welfareIcon from "@/assets/welfare-icon.png";
import contactIcon from "@/assets/contact-icon.png";

const QuickAccessSection = () => {
  const quickAccessItems = [
    {
      image: articlesIcon,
      title: "Articles",
      description: "In-depth Islamic articles and scholarly insights",
      href: "#articles",
      id: "articles"
    },
    {
      image: audioIcon,
      title: "Audio",
      description: "Khutbahs, lectures, and Qur'anic recitations",
      href: "#audio",
      id: "audio"
    },
    {
      image: publicationsIcon,
      title: "Publications",
      description: "Books, booklets, and Islamic literature",
      href: "#publications",
      id: "publications"
    },
    {
      image: programsIcon,
      title: "Programs",
      description: "Educational events and community activities",
      href: "#programs",
      id: "programs"
    },
    {
      image: welfareIcon,
      title: "Welfare",
      description: "Charitable projects and community support",
      href: "#welfare",
      id: "welfare"
    },
    {
      image: contactIcon,
      title: "Contact",
      description: "Get in touch with our team",
      href: "#contact",
      id: "contact"
    }
  ];

  const handleCardClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickAccessItems.map((item, index) => (
            <Card 
              key={item.title}
              onClick={() => handleCardClick(item.id)}
              className="group hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent/50 mb-6 group-hover:scale-110 transition-transform duration-200 shadow-elegant">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 font-sf-pro">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccessSection;