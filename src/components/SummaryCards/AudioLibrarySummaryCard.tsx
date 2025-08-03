import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Music, Users, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AudioLibrarySummaryCardProps {
  tracksCount: number;
  speakersCount: number;
}

const AudioLibrarySummaryCard = ({ 
  tracksCount, 
  speakersCount 
}: AudioLibrarySummaryCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Music className="h-5 w-5" />
          Audio Library
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{tracksCount}</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <Music className="h-3 w-3" />
              Tracks
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{speakersCount}</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <Users className="h-3 w-3" />
              Speakers
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Listen to inspiring Islamic lectures and speeches from renowned scholars 
          covering various topics of Islamic knowledge.
        </p>
        <Button 
          className="w-full" 
          onClick={() => navigate('/audio-library')}
        >
          Browse Audio
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default AudioLibrarySummaryCard;