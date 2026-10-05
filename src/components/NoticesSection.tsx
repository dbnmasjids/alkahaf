import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { notices as noticeData, type Notice } from "@/data/siteContent";
import { glassPanel } from "@/lib/glass";

const activeNotices = noticeData
  .filter((notice) => notice.is_active)
  .sort((a, b) => b.priority - a.priority);

const formatNoticeDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const noticeLabel = (notice: Notice) => {
  if (notice.event_date) {
    return formatNoticeDate(notice.event_date);
  }
  return notice.notice_type === "reminder" ? "Reminder" : "Announcement";
};

const lightTone = {
  panel: glassPanel,
  label: "text-gold-deep",
  title: "text-foreground",
  body: "text-muted-foreground",
  link: "text-primary",
  dotActive: "bg-gold-deep",
  dotIdle: "bg-foreground/20",
  control: "border-white/80 bg-white/60 backdrop-blur-md hover:bg-white/90",
};

const photoTone = {
  panel:
    "border border-white/20 bg-[hsl(214_50%_10%/0.4)] backdrop-blur-lg backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_24px_48px_-20px_rgba(0,0,0,0.6)]",
  label: "text-gold",
  title: "text-white",
  body: "text-white/75",
  link: "text-gold",
  dotActive: "bg-gold",
  dotIdle: "bg-white/30",
  control: "border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white",
};

interface NoticesSectionProps {
  onPhoto?: boolean;
  /** Rendered inside a page that already provides the backdrop and heading. */
  embedded?: boolean;
}

const NoticesSection = ({ onPhoto = false, embedded = false }: NoticesSectionProps) => {
  const tone = onPhoto || embedded ? photoTone : lightTone;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openNotice, setOpenNotice] = useState<Notice | null>(null);

  const nextSlide = useCallback(() => {
    if (!activeNotices.length) {
      return;
    }
    setCurrentSlide((prev) => (prev + 1) % activeNotices.length);
  }, []);

  const prevSlide = useCallback(() => {
    if (!activeNotices.length) {
      return;
    }
    setCurrentSlide((prev) => (prev - 1 + activeNotices.length) % activeNotices.length);
  }, []);

  useEffect(() => {
    if (activeNotices.length < 2 || openNotice) {
      return;
    }

    const interval = window.setInterval(nextSlide, 8000);
    return () => window.clearInterval(interval);
  }, [nextSlide, openNotice]);

  const notice = activeNotices[currentSlide];

  return (
    <section
      id="notices"
      data-nav-theme={onPhoto ? "dark" : undefined}
      className={
        embedded
          ? "relative"
          : `relative overflow-hidden py-24 md:py-32 ${onPhoto ? "bg-[hsl(214_50%_8%/0.35)]" : "bg-background"}`
      }
    >
      {!onPhoto && !embedded && <div className="absolute inset-0 bg-geometric" aria-hidden="true" />}
      <div className={`relative mx-auto max-w-6xl ${embedded ? "" : "container px-4"}`}>
        {!embedded && (
        <header className={`text-center mb-14 md:mb-20 ${onPhoto ? "[text-shadow:0_2px_12px_rgba(0,0,0,0.6)]" : ""}`}>
          <p className={`eyebrow mb-5 ${onPhoto ? "text-gold" : "text-gold-deep"}`}>Reminders &amp; Announcements</p>
          <h2 className={`text-4xl md:text-5xl font-medium mb-5 ${onPhoto ? "text-white" : "text-foreground"}`}>
            Notices
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${onPhoto ? "text-white/85" : "text-muted-foreground"}`}>
            Reflections, reminders and news from Al Kahaf Publications.
          </p>
        </header>
        )}

        {!notice ? (
          <div className="text-center py-20" role="status">
            <p className="text-muted-foreground">No notices at this time.</p>
          </div>
        ) : (
          <article
            className={`mx-auto max-w-5xl rounded-3xl p-6 sm:p-8 md:p-12 ${tone.panel}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="grid items-center gap-10 md:grid-cols-[380px_1fr] md:gap-16">
              <button
                type="button"
                onClick={() => setOpenNotice(notice)}
                className="group relative mx-auto block aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-xl border border-white/80 bg-white/80 p-3 shadow-elegant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`View full poster: ${notice.title}`}
              >
                <img
                  src={notice.poster_url}
                  alt={`${notice.title} poster`}
                  className="h-full w-full rounded-md object-contain"
                  loading="lazy"
                  width="380"
                  height="475"
                />
                <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-elegant transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="text-center md:text-left">
                <p className={`eyebrow mb-4 ${tone.label}`}>{noticeLabel(notice)}</p>
                <h3 className={`text-3xl md:text-4xl font-medium leading-tight ${tone.title}`}>
                  {notice.title}
                </h3>
                {notice.description && (
                  <p className={`mt-5 text-lg leading-relaxed ${tone.body}`}>
                    {notice.description}
                  </p>
                )}
                {notice.source && (
                  <p className={`mt-4 font-display text-sm italic ${tone.body}`}>
                    {notice.source}
                  </p>
                )}

                <Button
                  variant="link"
                  className={`mt-6 h-auto gap-2 p-0 ${tone.link}`}
                  onClick={() => setOpenNotice(notice)}
                >
                  Read the full poster
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>

                {activeNotices.length > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-4 md:justify-start">
                    <Button
                      variant="outline"
                      size="icon"
                      className={`rounded-full ${tone.control}`}
                      onClick={prevSlide}
                      aria-label="Previous notice"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </Button>

                    <div className="flex items-center gap-2" role="group" aria-label="Notice navigation dots">
                      {activeNotices.map((item, index) => (
                        <button
                          key={item.id}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            index === currentSlide ? `w-6 ${tone.dotActive}` : `w-1.5 ${tone.dotIdle}`
                          }`}
                          onClick={() => setCurrentSlide(index)}
                          aria-label={`Go to notice ${index + 1}: ${item.title}`}
                          aria-current={index === currentSlide ? "true" : "false"}
                        />
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      className={`rounded-full ${tone.control}`}
                      onClick={nextSlide}
                      aria-label="Next notice"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </article>
        )}
      </div>

      <Dialog open={openNotice !== null} onOpenChange={(open) => !open && setOpenNotice(null)}>
        <DialogContent className="max-w-3xl border-none bg-transparent p-0 shadow-none">
          {openNotice && (
            <>
              <DialogTitle className="sr-only">{openNotice.title}</DialogTitle>
              <DialogDescription className="sr-only">
                {openNotice.description ?? `${openNotice.title} poster`}
              </DialogDescription>
              <img
                src={openNotice.poster_url}
                alt={`${openNotice.title} poster`}
                className="max-h-[90vh] w-full rounded-lg object-contain"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default NoticesSection;
