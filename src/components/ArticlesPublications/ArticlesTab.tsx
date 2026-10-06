import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";
import type { Article } from "@/data/siteContent";
import ContentCard from "./ContentCard";

interface ArticlesTabProps {
  articles: Article[];
  onViewPDF: (pdfPath: string) => void;
}

const ArticlesTab = ({ articles, onViewPDF }: ArticlesTabProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article, index) => (
        <ContentCard
          key={article.id}
          index={index}
          category={article.category}
          title={article.title}
          description={article.excerpt}
          meta={
            <>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {article.author}
              </span>
              {article.readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              )}
            </>
          }
          actions={
            <Button
              className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => onViewPDF(article.pdfFile)}
            >
              <BookOpen className="mr-2 h-4 w-4 text-gold" />
              Read Article
              <ArrowRight className="ml-auto h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          }
        />
      ))}
    </div>
  );
};

export default ArticlesTab;
