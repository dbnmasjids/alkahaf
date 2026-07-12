import { BookOpen } from "lucide-react";
import ArticlesPublications from "@/components/ArticlesPublications/ArticlesPublications";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const IslamicInsights = () => {
  return (
    <SectionPageLayout
      icon={BookOpen}
      title="Islamic Insights"
      subtitle="Enlightening minds with timeless wisdom"
      iconClassName="bg-insights-primary"
      buttonClassName="border-insights-primary text-insights-primary hover:bg-insights-primary hover:text-white"
      containerClassName="bg-gradient-to-br from-insights-light to-white border border-insights-accent/50"
      overlayClassName="bg-gradient-to-br from-insights-primary/5 to-transparent"
      titleClassName="from-insights-primary to-insights-primary/80"
      subtitleClassName="text-insights-primary/70"
    >
        <ArticlesPublications />
    </SectionPageLayout>
  );
};

export default IslamicInsights;
