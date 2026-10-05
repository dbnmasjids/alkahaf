import { BookOpen } from "lucide-react";
import SummaryCard from "./SummaryCard";

interface IslamicInsightsSummaryCardProps {
  articlesCount: number;
  ebooksCount: number;
}

const IslamicInsightsSummaryCard = ({ 
  articlesCount, 
  ebooksCount 
}: IslamicInsightsSummaryCardProps) => (
  <SummaryCard
    index="01"
    accent="insights"
    icon={BookOpen}
    title="Islamic Insights"
    description="Explore our collection of Islamic articles and e-books covering spirituality, finance, Quran studies, and more."
    stats={[
      { value: String(articlesCount), label: "Articles" },
      { value: String(ebooksCount), label: "E-books" },
    ]}
    cta="View library"
    to="/islamic-insights"
  />
);

export default IslamicInsightsSummaryCard;
