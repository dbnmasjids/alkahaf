import { Headphones } from "lucide-react";
import AudioSection from "@/components/AudioSection/AudioSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const AudioLibrary = () => {
  return (
    <SectionPageLayout
      icon={Headphones}
      title="Audio Library"
      subtitle="Trusted Islamic audio advice, wherever you are"
      iconClassName="bg-audio-primary"
    >
        <AudioSection />
    </SectionPageLayout>
  );
};

export default AudioLibrary;
