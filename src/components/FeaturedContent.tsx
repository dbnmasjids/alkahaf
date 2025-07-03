import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Play, Download, ArrowRight } from "lucide-react";

const FeaturedContent = () => {
  const featuredArticles = [
    {
      title: "Understanding the Cave of the Seven Sleepers",
      excerpt: "A deep dive into the story of Ashab Al-Kahf and its lessons for modern Muslims in times of trial and tribulation.",
      readTime: "8 min read",
      category: "Tafsīr",
      image: "/lovable-uploads/15231b90-b8ec-43d0-8ad5-a2b1481a4110.png",
      featured: true
    },
    {
      title: "Youth and Faith in Modern Society",
      excerpt: "Addressing the challenges faced by young Muslims and providing guidance rooted in Islamic principles.",
      readTime: "5 min read",
      category: "Youth Topics",
      image: "/lovable-uploads/15231b90-b8ec-43d0-8ad5-a2b1481a4110.png"
    },
    {
      title: "The Art of Islamic Calligraphy",
      excerpt: "Exploring the spiritual and artistic dimensions of Arabic calligraphy in Islamic tradition.",
      readTime: "6 min read",
      category: "Culture",
      image: "/lovable-uploads/15231b90-b8ec-43d0-8ad5-a2b1481a4110.png"
    }
  ];

  const featuredAudio = [
    {
      title: "Friday Khutbah: Seeking Knowledge",
      speaker: "Sheikh Ahmad Musa",
      duration: "25:30",
      date: "December 2024"
    },
    {
      title: "Surah Al-Kahf Recitation",
      speaker: "Qari Ibrahim Hassan",
      duration: "45:12",
      date: "November 2024"
    }
  ];

  const welfareProjects = [
    {
      title: "Orphan Sponsorship Program",
      description: "Providing monthly support for orphaned children in our community",
      raised: "75,000",
      target: "100,000",
      currency: "ZMW"
    },
    {
      title: "Clean Water Initiative",
      description: "Installing water pumps in rural communities",
      raised: "45,000",
      target: "60,000",
      currency: "ZMW"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Featured Articles */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 font-sf-pro">
                Latest Articles
              </h2>
              <p className="text-muted-foreground">
                Explore our latest Islamic content and scholarly insights
              </p>
            </div>
            <Button variant="outline" className="hidden sm:flex">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article, index) => (
              <Card 
                key={article.title}
                className={`group cursor-pointer transition-all duration-300 hover:shadow-hover hover:scale-105 ${
                  index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-110 ${
                      index === 0 ? 'h-64 lg:h-80' : 'h-48'
                    }`}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                  </div>
                  {article.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-gradient-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className={`font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-200 ${
                    index === 0 ? 'text-xl lg:text-2xl' : 'text-lg'
                  }`}>
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    {article.readTime}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Audio & Welfare Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Featured Audio */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-sf-pro">
                  Latest Audio
                </h2>
                <p className="text-muted-foreground">
                  Listen to our recent khutbahs and lectures
                </p>
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            
            <div className="space-y-4">
              {featuredAudio.map((audio) => (
                <Card key={audio.title} className="group cursor-pointer hover:shadow-elegant transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center group-hover:bg-secondary/30 transition-colors duration-200">
                          <Play className="h-5 w-5 text-secondary" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
                          {audio.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {audio.speaker}
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{audio.duration}</span>
                          <span>{audio.date}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Welfare Projects */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-sf-pro">
                  Welfare Projects
                </h2>
                <p className="text-muted-foreground">
                  Support our ongoing charitable initiatives
                </p>
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            
            <div className="space-y-6">
              {welfareProjects.map((project) => (
                <Card key={project.title} className="group cursor-pointer hover:shadow-elegant transition-all duration-200">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">
                          {Math.round((parseInt(project.raised) / parseInt(project.target)) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-accent h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(parseInt(project.raised) / parseInt(project.target)) * 100}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>{project.currency} {parseInt(project.raised).toLocaleString()} raised</span>
                        <span>{project.currency} {parseInt(project.target).toLocaleString()} goal</span>
                      </div>
                    </div>
                    
                    <Button size="sm" className="w-full bg-gradient-accent hover:scale-105 transition-transform duration-200">
                      Donate Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedContent;