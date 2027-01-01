import { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function MediaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#12151e] via-[#0d1017] to-[#1a1510] text-[#9fa3b2] ${className}`}
      >
        <Disc3 className="w-7 h-7 text-[#e89d3c]/70" aria-hidden="true" />
        <span className="text-xs px-4 text-center line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
