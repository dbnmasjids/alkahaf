
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Clock, User } from "lucide-react";

interface Article {
  id: number;
  title: string;
  author: string;
  excerpt: string;
  readTime: string;
  category: string;
  publishDate: string;
  pdfFile: string;
}

interface ArticlesTabProps {
  articles: Article[];
  onViewPDF: (pdfPath: string) => void;
}

const ArticlesTab = ({ articles, onViewPDF }: ArticlesTabProps) => {
  const getCategoryBadgeColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Spirituality': 'bg-indigo-600 text-white',
      'Finance': 'bg-emerald-600 text-white',
      'Ramadan': 'bg-purple-600 text-white',
      'Dhikr': 'bg-blue-600 text-white',
      'Islamic Ethics': 'bg-orange-600 text-white',
      'Quran Studies': 'bg-green-600 text-white',
      'Fiqh': 'bg-rose-600 text-white',
      'Biography': 'bg-teal-600 text-white',
      'History': 'bg-amber-600 text-white',
      'Islamic Jurisprudence': 'bg-cyan-600 text-white',
      'Contemporary Issues': 'bg-slate-600 text-white'
    };
    return colors[category] || 'bg-gray-600 text-white';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <Card key={article.id} className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
          <CardContent className="p-6">
            <div className="mb-4">
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-2 ${getCategoryBadgeColor(article.category)}`}>
                {article.category}
              </span>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {article.excerpt}
              </p>
            </div>
            
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{article.readTime}</span>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              onClick={() => onViewPDF(article.pdfFile)}
            >
              <Eye className="h-3 w-3 mr-2" />
              Read Article
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ArticlesTab;
