import type { ReactNode } from "react";

interface ContentCardProps {
  index: number;
  category: string;
  title: string;
  description: string;
  meta: ReactNode;
  actions: ReactNode;
}

const ContentCard = ({ index, category, title, description, meta, actions }: ContentCardProps) => (
  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.35)] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-20px_rgba(15,23,42,0.45)] md:p-7">
    <span
      aria-hidden="true"
      className="absolute left-0 top-0 h-[3px] w-16 bg-gradient-to-r from-gold-deep to-gold transition-all duration-500 group-hover:w-full"
    />

    <div className="flex items-start justify-between gap-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">{category}</p>
      <span className="font-display text-3xl italic leading-none text-foreground/15 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>

    <h3 className="mt-3 mb-3 font-display text-xl font-medium leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
      {title}
    </h3>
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
