import { Heart } from "lucide-react";
import SummaryCard from "./SummaryCard";

interface WelfareProjectsSummaryCardProps {
  activeProjects: number;
  totalRaised: number;
}

const WelfareProjectsSummaryCard = ({ 
  activeProjects, 
  totalRaised 
}: WelfareProjectsSummaryCardProps) => (
  <SummaryCard
    index="03"
    accent="welfare"
    icon={Heart}
    title="Welfare Projects"
    description="Support our community welfare initiatives and help make a difference in people's lives through charitable projects."
    stats={[
      { value: String(activeProjects), label: "Active projects" },
      { value: `$${totalRaised.toLocaleString()}`, label: "Raised" },
    ]}
    cta="View projects"
    to="/welfare-projects"
  />
);

export default WelfareProjectsSummaryCard;
