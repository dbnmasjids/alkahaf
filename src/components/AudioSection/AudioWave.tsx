
interface AudioWaveProps {
  isPlaying: boolean;
}

const BAR_HEIGHTS = [10, 16, 12, 18, 8];

const AudioWave = ({ isPlaying }: AudioWaveProps) => (
  <div className="flex h-5 items-center gap-1">
    {BAR_HEIGHTS.map((height, i) => (
      <div
        key={i}
        className={`w-1 rounded-full bg-gold-deep transition-all duration-200 ${isPlaying ? "animate-pulse" : ""}`}
        style={{
          height: isPlaying ? height : 8,
          animationDelay: `${i * 0.1}s`,
        }}
      />
    ))}
  </div>
);

export default AudioWave;
