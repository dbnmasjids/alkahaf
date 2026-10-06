import { BookOpen } from "lucide-react";
import ArticlesPublications from "@/components/library/ArticlesPublications";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const IslamicInsights = () => {
  return (
    <SectionPageLayout
      icon={BookOpen}
      title="Islamic Insights"
      subtitle="Enlightening minds with timeless wisdom"
      iconClassName="bg-insights-primary"
    >
      <ArticlesPublications />
    </SectionPageLayout>
  );
};

export default IslamicInsights;
