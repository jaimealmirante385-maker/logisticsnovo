import { useState } from 'react';
import { Anchor } from 'lucide-react';

interface CourseImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function CourseImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
  fetchPriority,
}: CourseImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white/80 p-6 ${className}`}
      >
        <Anchor className="h-8 w-8 text-amber-500" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-center text-white/75">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
