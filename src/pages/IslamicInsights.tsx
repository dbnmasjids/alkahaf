import { BookOpen } from "lucide-react";
import ArticlesPublications from "@/components/library/ArticlesPublications";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const IslamicInsights = () => {
  return (
    <SectionPageLayout
      icon={BookOpen}
      title="Islamic Insights"
      subtitle="Enlightening minds with timeless wisdom"
      description="Free Islamic articles and e-books from Al Kaḥaf Publications in Lusaka, Zambia, covering spirituality, Quran studies, Islamic finance and more. Read online or download."
      iconClassName="bg-insights-primary"
    >
      <ArticlesPublications />
    </SectionPageLayout>
  );
};

export default IslamicInsights;
