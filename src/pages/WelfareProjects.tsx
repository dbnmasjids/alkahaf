import { Heart } from "lucide-react";
import WelfareSection from "@/components/welfare/WelfareSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const WelfareProjects = () => {
  return (
    <SectionPageLayout
      icon={Heart}
      title="Welfare Projects"
      subtitle="Supporting meaningful community initiatives"
      iconClassName="bg-welfare-primary"
    >
      <WelfareSection />
    </SectionPageLayout>
  );
};

export default WelfareProjects;
