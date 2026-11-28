import { useState } from 'react';
import { Home } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function PropertyImage({
  src,
  alt,
  title,
  className = '',
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-emerald-50 text-slate-500 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-lg bg-[#79B928]/15 text-[#5b8e1c] flex items-center justify-center mb-2">
          <Home className="w-5 h-5" />
        </div>
        {title && (
          <span className="text-xs font-medium text-slate-600 line-clamp-1">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
