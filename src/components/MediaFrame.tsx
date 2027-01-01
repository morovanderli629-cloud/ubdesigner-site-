import { useState } from 'react';
import { LayoutGrid } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  webpSrc?: string;
  width?: number;
  height?: number;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  webpSrc,
  width,
  height,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#17182B] text-white p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <LayoutGrid className="w-8 h-8 text-white/60 mb-3" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium tracking-tight text-white/90">
          {title ?? 'UB Designer'}
        </span>
      </div>
    );
  }

  const imgElement = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${imgClassName}`}
    />
  );

  return (
    <div className={`relative overflow-hidden bg-[#F7F5FA] ${className}`}>
      {webpSrc ? (
        <picture className="block w-full h-full">
          <source srcSet={webpSrc} type="image/webp" />
          {imgElement}
        </picture>
      ) : (
        imgElement
      )}
    </div>
  );
}
