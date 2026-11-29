import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  mode?: 'natural' | 'cover' | 'contain';
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  mode = 'natural',
  priority = false,
}: ResilientImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F1124] via-[#090A14] to-[#1A0B14] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-5 w-5 text-[#7A81C9]/70" strokeWidth={1.5} />
      </div>
    );
  }

  const sizeClasses =
    mode === 'cover'
      ? 'h-full w-full object-cover'
      : mode === 'contain'
        ? 'max-h-[82vh] max-w-[88vw] w-auto h-auto object-contain block'
        : 'w-full h-auto block';

  return (
    <div className={`relative overflow-hidden bg-[#0B0C18] ${className}`}>
      {!loaded && mode !== 'contain' && (
        <div
          className="min-h-[160px] w-full animate-pulse bg-gradient-to-br from-[#0E1022] via-[#090A13] to-[#170A12]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${sizeClasses} transition-opacity duration-200 ${
          loaded
            ? 'opacity-100'
            : mode === 'contain'
              ? 'opacity-0'
              : 'absolute inset-0 opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
