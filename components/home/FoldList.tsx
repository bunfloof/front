"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

interface FoldListProps {
  /** How many items there are, for the button. */
  count: number;
  className?: string;
  children: ReactNode;
}

/** A list that shows four items and a "Show all" button on phones. */
export function FoldList({ count, className, children }: FoldListProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ul
        className={cn(
          className,
          !open && "max-[859px]:[&>li:nth-child(n+5)]:hidden"
        )}
      >
        {children}
      </ul>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer py-3 font-display text-[15px] font-semibold underline underline-offset-[3px] min-[860px]:hidden"
        >
          Show all {count}
        </button>
      )}
    </>
  );
}
