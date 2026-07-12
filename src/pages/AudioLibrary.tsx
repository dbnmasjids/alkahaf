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
      buttonClassName="border-audio-primary text-audio-primary hover:bg-audio-primary hover:text-white"
      containerClassName="bg-gradient-to-br from-audio-light to-white border border-audio-accent/50"
      overlayClassName="bg-gradient-to-br from-audio-primary/5 to-transparent"
      titleClassName="from-audio-primary to-audio-primary/80"
      subtitleClassName="text-audio-primary/70"
    >
        <AudioSection />
    </SectionPageLayout>
  );
};

export default AudioLibrary;
