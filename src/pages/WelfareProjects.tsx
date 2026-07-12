import { Heart } from "lucide-react";
import WelfareSection from "@/components/WelfareSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const WelfareProjects = () => {
  return (
    <SectionPageLayout
      icon={Heart}
      title="Welfare Projects"
      subtitle="Supporting meaningful community initiatives"
      iconClassName="bg-welfare-primary"
      buttonClassName="border-welfare-primary text-welfare-primary hover:bg-welfare-primary hover:text-white"
      containerClassName="bg-gradient-to-br from-welfare-light to-white border border-welfare-accent/50"
      overlayClassName="bg-gradient-to-br from-welfare-primary/5 to-transparent"
      titleClassName="from-welfare-primary to-welfare-primary/80"
      subtitleClassName="text-welfare-primary/70"
    >
        <WelfareSection />
    </SectionPageLayout>
  );
};

export default WelfareProjects;
