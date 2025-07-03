import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Target, Users, Grid3X3, List, Info, TrendingUp } from "lucide-react";
import { useState } from "react";

const WelfareSection = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const projects = [
    {
      id: 1,
      title: "Orphan Sponsorship Program",
      description: "Supporting orphaned children with education, healthcare, and basic needs",
      location: "Lusaka",
      raised: 15000,
      target: 25000,
      supporters: 127,
      progress: 60
    },
    {
      id: 2,
      title: "Monthly Food Packs",
      description: "Providing essential food supplies to families in need across Lusaka",
      location: "Lusaka",
      raised: 8500,
      target: 12000,
      supporters: 85,
      progress: 71
    },
    {
      id: 3,
      title: "Clean Water Initiative",
      description: "Installing water pumps and wells in rural communities",
      location: "Rural Areas",
      raised: 22000,
      target: 30000,
      supporters: 156,
      progress: 73
    },
    {
      id: 4,
      title: "Education Support Program",
      description: "Providing school supplies and educational resources to underprivileged children",
      location: "Countrywide",
      raised: 5500,
      target: 10000,
      supporters: 42,
      progress: 55
    }
  ];

  return (
    <section id="welfare" className="py-20 bg-accent/20 border-b-[3px] border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sf-pro">
            Welfare Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in making a positive impact through our charitable initiatives
          </p>
        </div>
        
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="flex items-center gap-2"
            >
              <Grid3X3 className="h-4 w-4" />
              Grid View
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="flex items-center gap-2"
            >
              <List className="h-4 w-4" />
              List View
            </Button>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-hover transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-dark-yellow/20 to-dark-yellow/30 rounded-2xl mb-4 shadow-lg">
                    <TrendingUp className="h-8 w-8 text-dark-yellow" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3 font-sf-pro">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">{project.location}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-dark-yellow">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-accent rounded-full h-3 shadow-inner">
                      <div 
                        className="bg-gradient-accent h-3 rounded-full transition-all duration-300 shadow-sm"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-accent hover:scale-105 transition-all duration-200 text-white font-semibold shadow-lg">
                    <Info className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-hover transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-dark-yellow/20 to-dark-yellow/30 rounded-2xl flex-shrink-0 shadow-lg">
                      <TrendingUp className="h-8 w-8 text-dark-yellow" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground font-sf-pro">
                            {project.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{project.location}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-dark-yellow">{project.progress}%</div>
                          <div className="text-xs text-muted-foreground">{project.supporters} supporters</div>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="w-full bg-accent rounded-full h-3 shadow-inner">
                            <div 
                              className="bg-gradient-accent h-3 rounded-full transition-all duration-300 shadow-sm"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <Button className="bg-gradient-accent hover:scale-105 transition-all duration-200 text-white font-semibold shadow-lg">
                          <Info className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default WelfareSection;