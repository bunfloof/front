import { cn } from "@/lib/utils";

// One hand-drawn underline per title, so no two scribbles match: a wavy
// stroke out and one back, in a 200x14 box that stretches to the title width.
const scribbles = {
  services:
    "M2,6.3 Q5,3.9 20,6.9 Q35,4.9 50,7.8 Q65,3.7 80,7.6 Q95,10.7 110,5.6 Q125,7.4 140,5.9 Q155,5.1 170,7.3 Q185,6.7 200,7.5 M198,9.5 Q180,6.8 160,9.5 Q140,6.8 120,9.4 Q100,6.7 80,8.1 Q60,11.8 40,10.2",
  locations:
    "M2,8.0 Q5,7.5 20,6.0 Q35,1.7 50,8.6 Q65,7.8 80,6.7 Q95,3.0 110,6.6 Q125,6.1 140,7.8 Q155,7.0 170,7.4 Q185,5.7 200,8.0 M198,10.0 Q180,7.2 160,9.2 Q140,11.1 120,11.0 Q100,7.9 80,8.8 Q60,11.9 40,8.7",
  panel:
    "M2,5.1 Q5,7.5 20,5.5 Q35,2.8 50,5.0 Q65,5.0 80,4.4 Q95,3.5 110,5.3 Q125,9.9 140,5.8 Q155,1.9 170,7.7 Q185,4.0 200,8.9 M198,8.2 Q180,12.0 160,8.3 Q140,11.6 120,9.9 Q100,10.5 80,11.5 Q60,11.1 40,11.1",
  hardware:
    "M2,7.1 Q5,10.0 20,5.4 Q35,5.0 50,8.5 Q65,10.9 80,8.1 Q95,1.5 110,6.4 Q125,10.8 140,6.6 Q155,5.9 170,5.9 Q185,5.8 200,5.6 M198,10.3 Q180,9.4 160,8.5 Q140,12.3 120,9.0 Q100,7.3 80,10.4 Q60,12.1 40,8.3",
  support:
    "M2,7.1 Q5,4.5 20,6.7 Q35,7.2 50,4.7 Q65,2.4 80,8.6 Q95,1.4 110,8.4 Q125,4.5 140,8.6 Q155,6.7 170,8.3 Q185,7.5 200,6.6 M198,10.8 Q180,9.2 160,8.5 Q140,12.3 120,10.2 Q100,12.5 80,9.0 Q60,10.5 40,8.2",
  faq:
    "M2,5.0 Q5,10.9 20,7.9 Q35,1.7 50,7.5 Q65,3.8 80,5.7 Q95,4.4 110,6.6 Q125,2.5 140,4.8 Q155,2.2 170,8.5 Q185,7.6 200,6.2 M198,9.2 Q180,12.3 160,10.8 Q140,11.4 120,10.1 Q100,6.2 80,10.6 Q60,11.1 40,11.8",
};

interface SectionTitleProps {
  children: React.ReactNode;
  /** Which underline to draw under the title. */
  scribble: keyof typeof scribbles;
  className?: string;
}

/** Thin Mulish heading with a teal scribble, at the top of a homepage section. */
export function SectionTitle({
  children,
  scribble,
  className,
}: SectionTitleProps) {
  return (
    <h2
      className={cn(
        "relative mb-[26px] inline-block font-display text-[28px]/[1.2] font-light tracking-[-0.01em] text-home-ink",
        className
      )}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="absolute -bottom-[11px] left-0 h-3 w-full overflow-visible"
      >
        <path
          d={scribbles[scribble]}
          fill="none"
          stroke="#00C4AA"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </h2>
  );
}
