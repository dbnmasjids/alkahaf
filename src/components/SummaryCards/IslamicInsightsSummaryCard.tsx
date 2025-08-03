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
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Islamic Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{articlesCount}</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <FileText className="h-3 w-3" />
              Articles
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{publicationsCount}</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <BookOpen className="h-3 w-3" />
              E-Books
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Explore our collection of Islamic articles and e-books covering spirituality, 
          finance, Quran studies, and more.
        </p>
        <Button 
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