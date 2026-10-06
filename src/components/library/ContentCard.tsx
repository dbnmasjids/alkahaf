import type { ReactNode } from "react";
import { cardAccentLine, premiumCard } from "@/lib/styles";

interface ContentCardProps {
  index: number;
  category: string;
  title: string;
  description: string;
  meta: ReactNode;
  actions: ReactNode;
}

const ContentCard = ({ index, category, title, description, meta, actions }: ContentCardProps) => (
  <article className={`${premiumCard} p-6 md:p-7`}>
    <span aria-hidden="true" className={cardAccentLine} />

    <div className="flex items-start justify-between gap-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">{category}</p>
      <span aria-hidden="true" className="font-display text-3xl italic leading-none text-foreground/15 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>

    <h2 className="mt-3 mb-3 font-display text-xl font-medium leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
      {title}
    </h2>
    <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{description}</p>

    <div className="mt-auto">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-foreground/10 pt-4 text-xs text-muted-foreground">
        {meta}
      </div>
      {actions}
    </div>
  </article>
);

export default ContentCard;
