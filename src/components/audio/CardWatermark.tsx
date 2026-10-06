import { AUDIO_ART_IMAGE } from "@/data/assets";

/** Faded microphone art behind an audio card; `className` sets width, opacity and fade. */
const CardWatermark = ({ className }: { className: string }) => (
  <img
    src={AUDIO_ART_IMAGE}
    alt=""
    aria-hidden="true"
    loading="lazy"
    className={`pointer-events-none absolute inset-y-0 right-0 h-full object-cover object-right transition-opacity duration-500 ${className}`}
  />
);

export default CardWatermark;
