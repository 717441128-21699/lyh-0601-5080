import { cn } from '@/lib/utils';

export function SoundWave({ className, barCount = 5 }: { className?: string; barCount?: number }) {
  return (
    <div className={cn('flex items-end gap-1 h-8', className)}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'w-1 bg-gradient-to-t from-gold-500 to-gold-300 rounded-full',
            i % 3 === 0 ? 'animate-wave h-8' :
            i % 3 === 1 ? 'animate-wave-delay h-6' : 'animate-wave-delay-2 h-4'
          )}
        />
      ))}
    </div>
  );
}

export function ScoreRing({ score, size = 80, label }: { score: number; size?: number; label?: string }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(59, 83, 125, 0.3)"
          strokeWidth="4"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F0B429" />
            <stop offset="100%" stopColor="#F5C94F" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-gold-400">{score}</span>
        {label && <span className="text-[10px] text-navy-300">{label}</span>}
      </div>
    </div>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const colorMap: Record<string, string> = {
    '入门': 'bg-green-500/15 text-green-400 border-green-500/20',
    '初级': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    '中级': 'tag-gold',
    '高级': 'tag-coral',
    '专业': 'tag-purple',
  };
  return (
    <span className={cn('tag', colorMap[difficulty] || 'tag-gold')}>
      {difficulty}
    </span>
  );
}

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn('w-4 h-4', i < Math.floor(rating) ? 'text-gold-500' : 'text-navy-600')}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm text-navy-200 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}
