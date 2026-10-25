import { Suspense, lazy, useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notices as noticeData, type Notice } from "@/data/siteContent";
import { posterImageProps } from "@/lib/files";
import { prefersReducedMotion } from "@/lib/motion";

const NoticePosterDialog = lazy(() => import("./NoticePosterDialog"));

const AUTO_ADVANCE_MS = 8000;

const activeNotices = noticeData.filter((notice) => notice.is_active);

const formatNoticeDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const noticeLabel = (notice: Notice) => {
  if (notice.event_date) {
    return formatNoticeDate(notice.event_date);
  }
  return notice.notice_type === "reminder" ? "Reminder" : "Announcement";
};

const controlClass = "rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white";

interface NoticesSectionProps {
  /** Rendered inside a page that already provides the backdrop and heading. */
  embedded?: boolean;
}

const NoticesSection = ({ embedded = false }: NoticesSectionProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openNotice, setOpenNotice] = useState<Notice | null>(null);
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduceMotion] = useState(prefersReducedMotion);
  const sectionRef = useRef<HTMLElement>(null);

  const openPoster = (item: Notice) => {
    setPosterLoaded(true);
    setOpenNotice(item);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  };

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
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /** Auto-advance only while the carousel is on screen and nobody is reading or interacting with it. */
  useEffect(() => {
    if (activeNotices.length < 2 || openNotice || !inView || hovered || focused || reduceMotion) {
      return;
    }
    const interval = window.setInterval(() => {
      if (!document.hidden) nextSlide();
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(interval);
  }, [nextSlide, openNotice, inView, hovered, focused, reduceMotion]);

  /** Warm the cache for the next and previous posters so changing slide never shows a blank frame. */
  useEffect(() => {
    if (!inView || activeNotices.length < 2) return;
    const count = activeNotices.length;
    for (const offset of [1, -1]) {
      const image = new Image();
      image.crossOrigin = posterImageProps.crossOrigin;
      image.src = activeNotices[(currentSlide + offset + count) % count].poster_url;
    }
  }, [currentSlide, inView]);

  const notice = activeNotices[currentSlide];
  /** The Notices page has no section heading, so the title moves up a level there. */
  const NoticeTitle = embedded ? "h2" : "h3";

  return (
    <section
      ref={sectionRef}
      id="notices"
      className={embedded ? "relative" : "relative overflow-hidden bg-[hsl(214_50%_8%/0.35)] py-24 md:py-32"}
    >
      <div className={`relative mx-auto max-w-6xl ${embedded ? "" : "container px-4"}`}>
        {!embedded && (
          <header className="mb-14 text-center [text-shadow:0_2px_12px_rgba(0,0,0,0.6)] md:mb-20">
            <p className="eyebrow mb-5 text-gold">Reminders &amp; Announcements</p>
            <h2 className="mb-5 text-4xl font-medium text-white md:text-5xl">Notices</h2>
            <p className="mx-auto max-w-2xl text-lg text-white/85">
              Reflections, reminders and news from Al Kahaf Publications.
            </p>
          </header>
        )}

        {!notice ? (
          <div className="py-20 text-center" role="status">
            <p className="text-white/70">No notices at this time.</p>
          </div>
        ) : (
          <article
            className="mx-auto max-w-5xl rounded-3xl border border-white/20 bg-[hsl(214_50%_10%/0.4)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_24px_48px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-8 md:p-12 md:backdrop-blur-lg md:backdrop-saturate-150"
            aria-live="polite"
            aria-atomic="true"
            onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={handleBlur}
          >
            <div className="grid items-center gap-10 md:grid-cols-[380px_1fr] md:gap-16">
              <button
                type="button"
                onClick={() => openPoster(notice)}
                className="group relative mx-auto block aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-xl border border-white/80 bg-white/80 p-3 shadow-elegant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`View full poster: ${notice.title}`}
              >
                <img
                  {...posterImageProps}
                  src={notice.poster_url}
                  alt={`${notice.title} poster`}
                  className="h-full w-full rounded-md object-contain"
                  loading="lazy"
                  decoding="async"
                  width="380"
                  height="475"
                />
                <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-elegant transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="min-h-[12.5rem] text-center md:min-h-[22rem] md:text-left">
                <p className="eyebrow mb-4 text-gold">{noticeLabel(notice)}</p>
                <NoticeTitle className="text-3xl font-medium leading-tight text-white md:text-4xl">{notice.title}</NoticeTitle>
                {notice.description && (
                  <p className="mt-5 text-lg leading-relaxed text-white/75">{notice.description}</p>
                )}
                {notice.source && (
                  <p className="mt-4 font-display text-sm italic text-white/75">{notice.source}</p>
                )}

                <Button
                  variant="link"
                  className="mt-6 h-auto gap-2 p-0 text-gold"
                  onClick={() => openPoster(notice)}
                >
                  Read the full poster
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>

                {activeNotices.length > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-4 md:justify-start">
                    <Button
                      variant="outline"
                      size="icon"
                      className={controlClass}
                      onClick={prevSlide}
                      aria-label="Previous notice"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </Button>

                    <div className="flex items-center" role="group" aria-label="Notice navigation dots">
                      {activeNotices.map((item, index) => (
                        <button
                          key={item.id}
                          type="button"
                          className="flex h-6 min-w-6 items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
                          onClick={() => setCurrentSlide(index)}
                          aria-label={`Go to notice ${index + 1}: ${item.title}`}
                          aria-current={index === currentSlide ? "true" : undefined}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              index === currentSlide ? "w-6 bg-gold" : "w-1.5 bg-white/30"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      className={controlClass}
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

      {posterLoaded && (
        <Suspense fallback={null}>
          <NoticePosterDialog notice={openNotice} onClose={() => setOpenNotice(null)} />
        </Suspense>
      )}
    </section>
  );
};

export default NoticesSection;
