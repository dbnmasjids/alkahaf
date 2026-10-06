import { Heart } from "lucide-react";
import WelfareSection from "@/components/welfare/WelfareSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const WelfareProjects = () => {
  return (
    <SectionPageLayout
      icon={Heart}
      title="Welfare Projects"
      subtitle="Supporting meaningful community initiatives"
      description="Community welfare projects run by Al Kaḥaf Publications in Zambia. See what each project supports, how far it has come, and how you can help."
      iconClassName="bg-welfare-primary"
    >
      <WelfareSection />
    </SectionPageLayout>
  );
};

export default WelfareProjects;
