import { cn } from "@/lib/utils";

// Uneven edges between two sections of different colors: about twelve long
// straight lines each, on a 1440x96 strip that stretches to the page's width.
const shapes = {
  a: "M0,40 118,16 272,30 396,72 560,64 700,86 862,54 1010,60 1128,20 1296,36 1376,10 1440,24 V97 H0Z",
  b: "M0,20 154,50 282,38 436,74 618,84 742,46 908,56 1056,14 1204,28 1322,68 1440,54 V97 H0Z",
  c: "M0,68 100,42 276,56 410,20 574,28 722,62 886,50 1040,84 1184,74 1304,32 1440,46 V97 H0Z",
  d: "M0,28 176,10 314,42 478,34 646,70 800,58 964,82 1104,46 1268,54 1440,12 V97 H0Z",
  e: "M0,30 150,58 294,44 440,72 604,58 700,48 904,48 1086,20 1302,16 1392,46 1440,36 V97 H0Z",
  // Hangs down from the top instead (the footer's).
  top: "M0,-1 0,68 100,42 276,56 410,20 574,28 722,62 886,50 1040,84 1184,74 1304,32 1440,46 V-1Z",
};

interface SectionEdgeProps {
  shape: keyof typeof shapes;
  /** Color of the section on the other side, as a fill-* class. */
  className: string;
}

/**
 * The next section's color, reaching up into the bottom of this one. Goes
 * last in a section that is "relative"; "top" goes first and hangs down.
 */
export function SectionEdge({ shape, className }: SectionEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className={cn(
        "home-edge pointer-events-none absolute left-0 block w-full",
        shape === "top" ? "-top-px" : "-bottom-px",
        className
      )}
    >
      <path d={shapes[shape]} />
    </svg>
  );
}
