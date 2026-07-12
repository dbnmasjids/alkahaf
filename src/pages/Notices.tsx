import { Bell } from "lucide-react";
import NoticesSection from "@/components/NoticesSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const Notices = () => {
  return (
    <SectionPageLayout
      icon={Bell}
      title="Notices & Announcements"
      subtitle="Stay updated with our latest programs and events"
      iconClassName="bg-orange-500"
      buttonClassName="border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white"
      containerClassName="bg-gradient-to-br from-orange-50 to-white border border-orange-200 dark:from-orange-950/20 dark:to-background dark:border-orange-800/30"
      overlayClassName="bg-gradient-to-br from-orange-500/5 to-transparent"
      titleClassName="from-orange-600 to-orange-500"
      subtitleClassName="text-orange-600/70"
    >
        <NoticesSection />
    </SectionPageLayout>
  );
};

export default Notices;
