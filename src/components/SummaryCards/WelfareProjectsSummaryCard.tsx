import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Target, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface WelfareProjectsSummaryCardProps {
  activeProjects: number;
  totalRaised: number;
}

const WelfareProjectsSummaryCard = ({ 
  activeProjects, 
  totalRaised 
}: WelfareProjectsSummaryCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="h-full bg-welfare-light border-welfare-accent hover:shadow-elegant transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-welfare-primary">
          <Heart className="h-5 w-5 text-welfare-primary" />
          Welfare Projects
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-welfare-primary">{activeProjects}</div>
            <div className="text-sm text-welfare-primary/70 flex items-center justify-center gap-1">
              <Target className="h-3 w-3" />
              Active Projects
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-welfare-primary">R{totalRaised.toLocaleString()}</div>
            <div className="text-sm text-welfare-primary/70 flex items-center justify-center gap-1">
              <Heart className="h-3 w-3" />
              Total Raised
            </div>
          </div>
        </div>
        <p className="text-sm text-welfare-primary/80">
          Support our community welfare initiatives and help make a difference 
          in people's lives through charitable projects.
        </p>
        <Button 
          variant="welfare"
          className="w-full" 
          onClick={() => navigate('/welfare-projects')}
        >
          View Projects
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default WelfareProjectsSummaryCard;