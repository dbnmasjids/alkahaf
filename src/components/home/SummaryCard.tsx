import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { prefetchOnIntent } from "@/lib/prefetch";

type Accent = "insights" | "audio" | "welfare";

const accents: Record<Accent, { line: string; tile: string; glow: string }> = {
  insights: {
    line: "via-[hsl(212_70%_60%)]",
    tile: "from-[hsl(212_60%_42%)] to-[hsl(212_55%_24%)]",
    glow: "group-hover:shadow-[0_30px_60px_-24px_hsl(212_70%_50%/0.55)]",
  },
  audio: {
    line: "via-[hsl(352_60%_55%)]",
    tile: "from-[hsl(352_52%_44%)] to-[hsl(352_48%_26%)]",
    glow: "group-hover:shadow-[0_30px_60px_-24px_hsl(352_60%_45%/0.55)]",
  },
  welfare: {
    line: "via-gold",
    tile: "from-[hsl(38_62%_52%)] to-[hsl(34_60%_32%)]",
    glow: "group-hover:shadow-[0_30px_60px_-24px_hsl(38_60%_50%/0.5)]",
  },
};

interface SummaryCardProps {
  index: string;
  accent: Accent;
  icon: LucideIcon;
  title: string;
  description: string;
  stats: readonly { value: string; label: string }[];
  cta: string;
  to: string;
}

const SummaryCard = ({ index, accent, icon: Icon, title, description, stats, cta, to }: SummaryCardProps) => {
  const tone = accents[accent];

  return (
    <Link
      to={to}
      {...prefetchOnIntent(to)}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_24px_48px_-24px_rgba(0,0,0,0.6)] transition-all duration-500 hover:-translate-y-1 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${tone.glow}`}
    >
      <span
        className={`absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${tone.line} to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden="true"
      />

      <div className="mb-10 flex items-start justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tone.tile} text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_8px_20px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/15`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-sm italic text-gold/80">{index}</span>
      </div>

      <h3 className="mb-3 text-2xl font-medium text-white">{title}</h3>
      <p className="mb-10 text-sm leading-relaxed text-white/65">{description}</p>

      <div className="mt-auto mb-8 grid grid-cols-2 border-t border-white/10 pt-6 text-center lg:text-left">
        {stats.map((stat, i) => (
          <div key={stat.label} className={i > 0 ? "border-l border-white/10 lg:pl-6" : ""}>
            <p className="font-display text-3xl font-medium leading-none text-white tabular-nums">
              {stat.value}
            </p>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.2em] text-white/50">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <span className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-all duration-300 group-hover:gap-3">
        {cta}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </Link>
  );
};

export default SummaryCard;
