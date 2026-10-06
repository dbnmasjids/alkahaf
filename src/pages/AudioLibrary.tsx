import { Headphones } from "lucide-react";
import AudioSection from "@/components/audio/AudioSection";
import SectionPageLayout from "@/components/layout/SectionPageLayout";

const AudioLibrary = () => {
  return (
    <SectionPageLayout
      icon={Headphones}
      title="Audio Library"
      subtitle="Trusted Islamic audio advice, wherever you are"
      description="Listen to and download Islamic lectures and talks by trusted scholars, shared by Al Kaḥaf Publications in Lusaka, Zambia. Browse by speaker or theme."
      iconClassName="bg-audio-primary"
    >
      <AudioSection />
    </SectionPageLayout>
  );
};

export default AudioLibrary;
