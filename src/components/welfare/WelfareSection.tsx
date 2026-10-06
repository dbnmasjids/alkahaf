import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Grid3X3, HandHeart, List, TrendingUp } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/contact";
import { welfareProjects } from "@/data/siteContent";
import { cn } from "@/lib/utils";
import { useState } from "react";

type ViewMode = "grid" | "list";

const viewModes = [
  { mode: "grid", label: "Grid View", icon: Grid3X3 },
  { mode: "list", label: "List View", icon: List },
] as const;

const ProjectIcon = ({ className }: { className?: string }) => (
  <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-dark-yellow/20 to-dark-yellow/30 shadow-lg", className)}>
    <TrendingUp className="h-8 w-8 text-dark-yellow" />
  </div>
);

const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="h-3 w-full rounded-full bg-accent shadow-inner">
    <div
      className="h-3 rounded-full bg-gradient-accent shadow-sm transition-all duration-300"
      style={{ width: `${progress}%` }}
    />
  </div>
);

const supportHref = (title: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Supporting: ${title}`)}`;

const SupportButton = ({ title, className = "" }: { title: string; className?: string }) => (
  <Button asChild className={`bg-gradient-accent font-semibold text-white ${className}`}>
    <a href={supportHref(title)}>
      <HandHeart className="mr-2 h-4 w-4" aria-hidden="true" />
      Support this project
    </a>
  </Button>
);

const WelfareSection = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  return (
    <section id="welfare">
      <header className="mb-10 text-center md:mb-12">
        <h2 className="mb-4 text-3xl font-medium text-foreground md:text-4xl">Giving Hope</h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Empowering lives through acts of compassion and care.
        </p>
      </header>

      <nav className="mb-8 flex items-center gap-2" aria-label="View mode selection">
        {viewModes.map(({ mode, label, icon: Icon }) => (
          <Button
            key={mode}
            variant={viewMode === mode ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode(mode)}
            className="flex items-center gap-2"
            aria-label={`Switch to ${mode} view`}
            aria-pressed={viewMode === mode}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </Button>
        ))}
      </nav>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
          {welfareProjects.map((project) => (
            <Card key={project.id} className="group transition-all duration-300 hover:shadow-hover" role="listitem">
              <CardContent className="p-6">
                <ProjectIcon className="mb-4" />
                <h3 className="mb-3 text-xl font-medium text-foreground">{project.title}</h3>
                <p className="mb-2 text-sm text-muted-foreground">{project.location}</p>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                <div className="mb-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-dark-yellow">{project.progress}%</span>
                  </div>
                  <ProgressBar progress={project.progress} />
                </div>

                <SupportButton title={project.title} className="w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4" role="list">
          {welfareProjects.map((project) => (
            <Card key={project.id} className="group transition-all duration-300 hover:shadow-hover" role="listitem">
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <ProjectIcon className="hidden flex-shrink-0 sm:flex" />
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-medium text-foreground">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">{project.location}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-dark-yellow">{project.progress}%</div>
                        <div className="text-xs text-muted-foreground">{project.supporters} supporters</div>
                      </div>
                    </div>
                    <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex-1">
                        <ProgressBar progress={project.progress} />
                      </div>
                      <SupportButton title={project.title} className="w-full sm:w-auto" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};

export default WelfareSection;
