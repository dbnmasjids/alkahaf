import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Headphones, Book, Calendar, Heart, Mail } from "lucide-react";

const QuickAccessSection = () => {
  const quickAccessItems = [
    {
      icon: BookOpen,
      title: "Articles",
      description: "In-depth Islamic articles and scholarly insights",
      href: "#articles",
      color: "text-primary"
    },
    {
      icon: Headphones,
      title: "Audio",
      description: "Khutbahs, lectures, and Qur'anic recitations",
      href: "#audio",
      color: "text-secondary"
    },
    {
      icon: Book,
      title: "Publications",
      description: "Books, booklets, and Islamic literature",
      href: "#publications",
      color: "text-islamic-green"
    },
    {
      icon: Calendar,
      title: "Programs",
      description: "Educational events and community activities",
      href: "#programs",
      color: "text-primary"
    },
    {
      icon: Heart,
      title: "Welfare",
      description: "Charitable projects and community support",
      href: "#welfare",
      color: "text-secondary"
    },
    {
      icon: Mail,
      title: "Contact",
      description: "Get in touch with our team",
      href: "#contact",
      color: "text-islamic-green"
    }
  ];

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
              className="group hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-6 group-hover:scale-110 transition-transform duration-200`}>
                  <item.icon className={`h-8 w-8 ${item.color}`} />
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