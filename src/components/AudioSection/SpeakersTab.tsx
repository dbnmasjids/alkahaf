import { ArrowRight, Headphones } from "lucide-react";
import type { Speaker } from "@/data/siteContent";

interface SpeakersTabProps {
  speakers: Speaker[];
  trackCountsBySpeaker: Record<number, number>;
  speakersWithAudio: Set<number>;
  onSpeakerClick: (speaker: Speaker) => void;
  speakerImage?: string;
}

const lectureLabel = (count: number) => {
  if (count === 0) {
    return "Lectures coming soon";
  }
  return `${count} ${count === 1 ? "lecture" : "lectures"}`;
};

const SpeakersTab = ({ speakers, trackCountsBySpeaker, speakersWithAudio, onSpeakerClick, speakerImage }: SpeakersTabProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-5">
      {speakers.map((speaker) => {
        const count = trackCountsBySpeaker[speaker.id] ?? 0;
        return (
          <button
            key={speaker.id}
            type="button"
            onClick={() => onSpeakerClick(speaker)}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.35)] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-20px_rgba(15,23,42,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {speakerImage && (
              <img
                src={speakerImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/3 object-cover object-right opacity-30 transition-opacity duration-500 [mask-image:linear-gradient(to_left,black_30%,transparent)] group-hover:opacity-45"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-[3px] w-12 bg-gradient-to-r from-gold-deep to-gold transition-all duration-500 group-hover:w-full"
            />

            {speakersWithAudio.has(speaker.id) && (
              <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold shadow-md ring-1 ring-gold/40">
                <Headphones className="h-3 w-3" aria-hidden="true" />
                Audio
              </span>
            )}

            <div className="relative flex h-full flex-col">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[hsl(212_55%_30%)] to-[hsl(214_50%_14%)] text-sm font-bold tracking-wide text-gold shadow-md ring-2 ring-gold/40 ring-offset-2 ring-offset-white">
                {speaker.initials}
              </span>
              <h3 className="font-display text-lg font-medium leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                {speaker.name}
              </h3>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                {speaker.specialty}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 border-t border-foreground/10 pt-3 text-xs">
                  <span className="text-muted-foreground">{lectureLabel(count)}</span>
                  <span className="flex items-center gap-1 font-medium text-primary">
                    View lectures
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default SpeakersTab;
