'use client';

interface AccuracyStarsProps {
  rating: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const accuracyLabels: Record<number, string> = {
  5: 'Primary Sources',
  4: 'Well Documented',
  3: 'Period Typical',
  2: 'Reasonable Inference',
  1: 'Speculative',
};

export default function AccuracyStars({ rating, showLabel = false, size = 'md' }: AccuracyStarsProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const filled = Math.min(5, Math.max(0, Math.round(rating)));
  const empty = 5 - filled;

  return (
    <div className="inline-flex items-center gap-2">
      <span className={`stars ${sizeClasses[size]}`}>
        {'★'.repeat(filled)}
        <span className="stars-empty">{'★'.repeat(empty)}</span>
      </span>
      {showLabel && (
        <span className="text-xs text-archival-rust font-medium uppercase tracking-wide">
          {accuracyLabels[filled] || 'Unknown'}
        </span>
      )}
    </div>
  );
}
