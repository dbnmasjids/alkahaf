import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Target, Users } from "lucide-react";

const WelfareSection = () => {
  const projects = [
    {
      title: "Orphan Sponsorship Program",
      description: "Supporting orphaned children with education, healthcare, and basic needs",
      raised: 15000,
      target: 25000,
      supporters: 127
    },
    {
      title: "Monthly Food Packs",
      description: "Providing essential food supplies to families in need across Lusaka",
      raised: 8500,
      target: 12000,
      supporters: 85
    },
    {
      title: "Clean Water Initiative",
      description: "Installing water pumps and wells in rural communities",
      raised: 22000,
      target: 30000,
      supporters: 156
    }
  ];

  return (
    <section id="welfare" className="py-20 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Welfare Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in making a positive impact through our charitable initiatives
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-hover transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-center w-16 h-16 bg-dark-yellow/10 rounded-full mb-4">
                  <Heart className="h-8 w-8 text-dark-yellow" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3 font-sf-pro">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">${project.raised.toLocaleString()} / ${project.target.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-accent rounded-full h-2">
                    <div 
                      className="bg-dark-yellow h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(project.raised / project.target) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {project.supporters} supporters
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      {Math.round((project.raised / project.target) * 100)}% funded
                    </div>
                  </div>
                </div>
                
                <Button className="w-full mt-4 bg-dark-yellow hover:bg-dark-yellow/90 text-white">
                  Donate Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WelfareSection;