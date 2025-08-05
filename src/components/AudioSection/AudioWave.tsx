
interface AudioWaveProps {
  isPlaying: boolean;
}

const AudioWave = ({ isPlaying }: AudioWaveProps) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className={`w-1 bg-green-900 rounded-full transition-all duration-200 shadow-[0_0_4px_#14532D] ${
          isPlaying 
            ? `animate-pulse h-${3 + (i % 3)}`
            : 'h-2'
        }`}
        style={{
          animationDelay: `${i * 0.1}s`
        }}
      />
    ))}
  </div>
);

export default AudioWave;
