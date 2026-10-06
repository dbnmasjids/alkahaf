import { Bell } from "lucide-react";
import NoticesSection from "@/components/notices/NoticesSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const Notices = () => {
  return (
    <SectionPageLayout
      icon={Bell}
      title="Notices & Announcements"
      subtitle="Stay updated with our latest programs and events"
      description="Latest notices, programmes, events and announcements from Al Kaḥaf Publications in Lusaka, Zambia."
      iconClassName="bg-orange-500"
      framed={false}
    >
      <NoticesSection embedded />
    </SectionPageLayout>
  );
};

export default Notices;
