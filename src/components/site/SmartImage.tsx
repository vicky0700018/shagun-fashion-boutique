import { useEffect, useRef, useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  /** Classes for the frame: set the aspect ratio or size here. */
  className?: string;
  imgClassName?: string;
  /** Load immediately at high priority: use only for the first image a visitor sees. */
  priority?: boolean;
}

/** Image in a fixed frame with a soft loading tone and a branded fallback when it cannot load. */
export function SmartImage({ src, alt, className = "", imgClassName = "", priority }: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0 && src) setFailed(true);
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-secondary ${className}`}>
      {src && !failed ? (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-secondary text-primary/60"
        >
          <span className="font-serif text-4xl leading-none">S</span>
          <span className="text-[0.65rem] uppercase tracking-[0.25em]">Image coming soon</span>
        </div>
      )}
    </div>
  );
}
