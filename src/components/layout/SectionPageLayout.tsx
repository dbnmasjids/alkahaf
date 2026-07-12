import { Button } from "@/components/ui/button";
import { ArrowLeft, type LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

interface SectionPageLayoutProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  iconClassName: string;
  buttonClassName: string;
  containerClassName: string;
  overlayClassName: string;
  titleClassName: string;
  subtitleClassName: string;
  children: ReactNode;
}

const SectionPageLayout = ({
  icon: Icon,
  title,
  subtitle,
  iconClassName,
  buttonClassName,
  containerClassName,
  overlayClassName,
  titleClassName,
  subtitleClassName,
  children,
}: SectionPageLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-sf-pro">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className={`relative mb-6 md:mb-8 p-4 md:p-6 rounded-xl md:rounded-2xl shadow-lg ${containerClassName}`}>
          <div className={`absolute inset-0 rounded-xl md:rounded-2xl ${overlayClassName}`} />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 md:gap-4">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center shadow-md ${iconClassName}`}>
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>

                <div>
                  <h1 className={`text-xl md:text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${titleClassName}`}>
                    {title}
                  </h1>
                  <p className={`text-xs md:text-sm font-medium ${subtitleClassName}`}>{subtitle}</p>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className={`flex items-center gap-2 transition-all duration-300 text-sm ${buttonClassName}`}
              >
                <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>

        {children}
      </div>
    </div>
  );
};

export default SectionPageLayout;
