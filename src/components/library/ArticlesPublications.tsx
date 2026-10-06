import { useDeferredValue, useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Download, SearchX } from "lucide-react";
import ArticlesTab from "./ArticlesTab";
import PublicationsTab from "./PublicationsTab";
import PDFViewer, { type PdfDocument } from "./PDFViewer";
import LibrarySearch from "./LibrarySearch";
import { articles, publications } from "@/data/siteContent";

type LibraryTab = "articles" | "publications";

/** Lowercase without accents, so "kahaf" finds "Kaḥaf". */
const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const articleIndex = articles.map((a) => normalize([a.title, a.author, a.category, a.excerpt].join(" ")));
const publicationIndex = publications.map((p) => normalize([p.title, p.author, p.category, p.description].join(" ")));

/** Every word of the query must appear somewhere in the item. */
const filterBy = <T,>(items: T[], index: string[], words: string[]) =>
  words.length ? items.filter((_, i) => words.every((word) => index[i].includes(word))) : items;

const toWords = (query: string) => normalize(query).split(/\s+/).filter(Boolean);

const NoResults = ({ query, onClear }: { query: string; onClear: () => void }) => (
  <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/70 bg-white/50 px-6 py-12 text-center">
    <SearchX className="h-8 w-8 text-gold-deep" aria-hidden="true" />
    <p className="text-foreground/80">
      Nothing here matches <strong className="font-semibold text-foreground">“{query}”</strong>.
    </p>
    <button type="button" onClick={onClear} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
      Clear search
    </button>
  </div>
);

const ArticlesPublications = () => {
  const [selected, setSelected] = useState<PdfDocument | null>(null);
  const [tab, setTab] = useState<LibraryTab>("articles");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const words = useMemo(() => toWords(deferredQuery), [deferredQuery]);
  const shownArticles = useMemo(() => filterBy(articles, articleIndex, words), [words]);
  const shownPublications = useMemo(() => filterBy(publications, publicationIndex, words), [words]);

  /** Jump to the other tab when only it has matches, so results are never hidden behind a tab. */
  const changeQuery = (next: string) => {
    setQuery(next);
    const nextWords = toWords(next);
    const articleHits = filterBy(articles, articleIndex, nextWords).length;
    const publicationHits = filterBy(publications, publicationIndex, nextWords).length;
    if (tab === "articles" && !articleHits && publicationHits) setTab("publications");
    if (tab === "publications" && !publicationHits && articleHits) setTab("articles");
  };

  const searching = words.length > 0;
  const summary = searching
    ? `${shownArticles.length} ${shownArticles.length === 1 ? "article" : "articles"} and ${shownPublications.length} ${shownPublications.length === 1 ? "e-book" : "e-books"} found`
    : "";
  const countLabel = (count: number) => (searching ? ` (${count})` : "");

  return (
    <section id="articles">
      <LibrarySearch value={query} onChange={changeQuery} resultSummary={summary} />

      <Tabs value={tab} onValueChange={(value) => setTab(value as LibraryTab)} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="articles" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Articles{countLabel(shownArticles.length)}
          </TabsTrigger>
          <TabsTrigger value="publications" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Publications{countLabel(shownPublications.length)}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="space-y-6">
          {shownArticles.length ? (
            <ArticlesTab articles={shownArticles} onViewPDF={setSelected} />
          ) : (
            <NoResults query={query} onClear={() => changeQuery("")} />
          )}
        </TabsContent>

        <TabsContent value="publications" className="space-y-6">
          {shownPublications.length ? (
            <PublicationsTab publications={shownPublications} />
          ) : (
            <NoResults query={query} onClear={() => changeQuery("")} />
          )}
        </TabsContent>
      </Tabs>

      <PDFViewer pdf={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default ArticlesPublications;
