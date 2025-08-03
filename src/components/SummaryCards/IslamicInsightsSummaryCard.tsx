import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface IslamicInsightsSummaryCardProps {
  articlesCount: number;
  publicationsCount: number;
}

const IslamicInsightsSummaryCard = ({ 
  articlesCount, 
  publicationsCount 
}: IslamicInsightsSummaryCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="h-full bg-insights-light border-insights-accent hover:shadow-elegant transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-insights-primary">
          <BookOpen className="h-5 w-5 text-insights-primary" />
          Islamic Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-insights-primary">{articlesCount}</div>
            <div className="text-sm text-insights-primary/70 flex items-center justify-center gap-1">
              <FileText className="h-3 w-3" />
              Articles
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-insights-primary">{publicationsCount}</div>
            <div className="text-sm text-insights-primary/70 flex items-center justify-center gap-1">
              <BookOpen className="h-3 w-3" />
              E-Books
            </div>
          </div>
        </div>
        <p className="text-sm text-insights-primary/80">
          Explore our collection of Islamic articles and e-books covering spirituality, 
          finance, Quran studies, and more.
        </p>
        <Button 
          variant="insights"
          className="w-full" 
          onClick={() => navigate('/islamic-insights')}
        >
          View Library
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default IslamicInsightsSummaryCard;