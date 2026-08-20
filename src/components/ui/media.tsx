import Image from "next/image";
import { cn } from "@/lib/utils";

export interface PlaceholderBlockProps {
  label?: string;
  className?: string;
  ratio?: string;
  mark?: boolean;
}

/**
 * Branded blank surface used wherever an image has not been supplied yet.
 * Swap in your own visuals by providing an image `src` to <NsImage />.
 */
export function PlaceholderBlock({
  label,
  className,
  ratio = "aspect-[3/4]",
  mark = true,
}: PlaceholderBlockProps) {
  return (
    <div
      aria-label={label ? `Image placeholder for ${label}` : "Image placeholder"}
      role="img"
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#0a0a0c]",
        ratio,
        className
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -left-1/4 top-1/3 h-[160%] w-[120%] -rotate-12 bg-gradient-to-b from-transparent via-[#141418] to-transparent" />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        {mark && (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-[#2e2e33]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M12 3v18M3 12h18M5.2 5.2l13.6 13.6M18.8 5.2L5.2 18.8" />
          </svg>
        )}
        {label ? (
          <p className="font-display text-[0.6rem] font-medium uppercase tracking-[0.35em] text-[#3a3a40]">
            {label}
          </p>
        ) : (
          <p className="font-display text-[0.6rem] font-medium uppercase tracking-[0.35em] text-[#3a3a40]">
            Neutral State
          </p>
        )}
      </div>
      <span className="absolute bottom-3 right-3 font-display text-[0.5rem] uppercase tracking-[0.3em] text-[#2c2c31]">
        Image Slot
      </span>
    </div>
  );
}

export interface NsImageProps {
  src?: string | null;
  alt?: string;
  className?: string;
  ratio?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  width?: number;
  height?: number;
  placeholderLabel?: string;
}

/**
 * Central image renderer. When `src` is missing it renders a branded blank
 * placeholder; supply a real image path/URL to render it with next/image.
 */
export function NsImage({
  src,
  alt = "",
  className,
  ratio = "aspect-[3/4]",
  fill,
  sizes,
  priority,
  quality = 80,
  placeholderLabel,
}: NsImageProps) {
  if (!src) {
    return <PlaceholderBlock label={placeholderLabel} className={className} ratio={ratio} />;
  }

  if (fill) {
    return (
      <div className={cn("relative overflow-hidden", ratio, className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", ratio, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        priority={priority}
        quality={quality}
        className="object-cover"
      />
    </div>
  );
}