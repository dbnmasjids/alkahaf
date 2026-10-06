import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface LibrarySearchProps {
  value: string;
  onChange: (value: string) => void;
  resultSummary: string;
}

const LibrarySearch = ({ value, onChange, resultSummary }: LibrarySearchProps) => (
  <div className="relative mb-6" role="search">
    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" aria-hidden="true" />
    <Input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => event.key === "Escape" && value && onChange("")}
      placeholder="Search articles and e-books by title, author or topic"
      aria-label="Search the library"
      aria-describedby="library-search-summary"
      enterKeyHint="search"
      className="h-12 rounded-xl border-white/80 bg-white/75 pl-10 pr-11 text-base shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_4px_14px_-8px_rgba(15,23,42,0.35)] placeholder:text-foreground/45 focus-visible:ring-gold md:text-sm [&::-webkit-search-cancel-button]:hidden"
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange("")}
        aria-label="Clear search"
        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    )}
    <p id="library-search-summary" className="sr-only" aria-live="polite">
      {resultSummary}
    </p>
  </div>
);

export default LibrarySearch;
