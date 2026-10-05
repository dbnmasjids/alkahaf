import { Headphones } from "lucide-react";
import SummaryCard from "./SummaryCard";

interface AudioLibrarySummaryCardProps {
  tracksCount: number;
  speakersCount: number;
}

const AudioLibrarySummaryCard = ({ 
  tracksCount, 
  speakersCount 
}: AudioLibrarySummaryCardProps) => (
  <SummaryCard
    index="02"
    accent="audio"
    icon={Headphones}
    title="Audio Library"
    description="Listen to inspiring Islamic lectures and speeches from renowned scholars covering various topics of Islamic knowledge."
    stats={[
      { value: String(tracksCount), label: "Lectures" },
      { value: String(speakersCount), label: "Speakers" },
    ]}
    cta="Browse audio"
    to="/audio-library"
  />
);

export default AudioLibrarySummaryCard;
