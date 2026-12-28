import { cn } from "@/lib/utils";

interface ArtPlaceholderProps {
  /** What the finished artwork will show. */
  label: string;
  /** Sizing goes here: width, aspect ratio or height. */
  className?: string;
  /** Tighter padding and smaller type for thumbnails. */
  small?: boolean;
}

/**
 * Neutral hatched block that holds the place of artwork still to be drawn.
 * Swap it for the real image once it exists; never fill it with a stock image.
 */
export function ArtPlaceholder({ label, className, small }: ArtPlaceholderProps) {
  return (
    <div
      className={cn(
        "home-slot-hatch flex items-start bg-home-slot text-home-slot-ink",
        small
          ? "shrink-0 px-[5px] py-1 text-[10px]/[1.3]"
          : "px-2.5 py-2 text-[12px]/[1.3]",
        className
      )}
    >
      {label}
    </div>
  );
}
