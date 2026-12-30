import Image from "next/image";
import Link from "next/link";
import { Crowd } from "@/components/timeline/Crowd";
import { SectionTitle } from "@/components/ui/section-title";
import type { TimelineYear } from "@/lib/timeline";

interface YearSectionProps {
  year: TimelineYear;
  /** Which underline to draw under the title. */
  scribble: React.ComponentProps<typeof SectionTitle>["scribble"];
}

/**
 * One year of the timeline: the year and its customer count on the left, which
 * stay in view while the text beside them scrolls, and what happened on the
 * right, along the line. What it says is in lib/timeline.tsx.
 */
export function YearSection({ year, scribble }: YearSectionProps) {
  const { customers, title, entries, people, picture } = year;
  return (
    <section
      id={String(year.year)}
      className="group/year grid scroll-mt-[72px] gap-x-10 gap-y-5 min-[860px]:grid-cols-[260px_minmax(0,1fr)] min-[1100px]:grid-cols-[340px_minmax(0,1fr)]"
    >
      <div className="group-last/year:pb-0 min-[860px]:sticky min-[860px]:top-[92px] min-[860px]:self-start min-[860px]:pb-20">
        <div className="mb-4 flex items-end gap-x-4 min-[860px]:block">
          <p className="font-display text-[56px]/[1] font-extralight tracking-[-0.02em] text-home-ink min-[860px]:text-[88px]/[1]">
            {year.year}
          </p>
          <p className="pb-1 leading-[1.45] min-[860px]:mt-3 min-[860px]:pb-0">
            <strong className="block font-display text-[17px]/[1.4] font-semibold text-home-ink">
              {customers.toLocaleString("en-US")} customers
            </strong>
            by the end of the year
          </p>
        </div>
        <Crowd customers={customers} />
      </div>

      {/* The space between two years is in here, so the line runs through it */}
      <div className="border-l-2 border-home-line pb-[72px] pl-6 group-last/year:pb-0 min-[860px]:pb-24 min-[860px]:pl-10">
        <SectionTitle scribble={scribble} className="mb-8">
          <span className="sr-only">{year.year}: </span>
          {title}
        </SectionTitle>
        <div className="grid max-w-[640px] gap-[18px] text-[15px]/[1.65]">
          {entries.map((entry, i) => (
            <div key={i} className="relative">
              {entry.date && (
                <>
                  {/* On the line: its middle is 1px left of this column's
                      padding edge */}
                  <span
                    aria-hidden
                    className="home-cut-control absolute top-[5px] -left-[32px] size-3.5 bg-home-teal min-[860px]:-left-[48px]"
                  />
                  <time
                    dateTime={entry.date.iso}
                    className="block font-display text-[16px]/[1.5] font-semibold text-home-ink"
                  >
                    {entry.date.label}
                  </time>
                </>
              )}
              <p className="text-pretty">{entry.text}</p>
              {entry.quotes && (
                <ul className="mt-4 mb-1 grid gap-3">
                  {entry.quotes.map((quote) => (
                    <li
                      key={quote}
                      className="font-display text-[18px]/[1.45] font-light text-pretty text-home-ink"
                    >
                      &ldquo;{quote}&rdquo;
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {people && (
          <ul className="mt-8 flex flex-wrap gap-x-9 gap-y-5">
            {people.map((person) => (
              <li key={person.name} className="flex items-center gap-3.5">
                <Image
                  src={person.picture}
                  alt=""
                  width={64}
                  height={64}
                  className="home-cut-control size-16 object-cover"
                />
                <p className="font-display text-[16px]/[1.4] font-semibold text-home-ink">
                  {person.name}
                </p>
              </li>
            ))}
          </ul>
        )}

        {picture && (
          <Link href={picture.href} className="group mt-9 block max-w-[820px]">
            <span className="home-cut-shot relative block overflow-hidden">
              <Image
                src={picture.src}
                alt={picture.alt}
                width={picture.width}
                height={picture.height}
                className="block w-full object-cover object-top"
                style={{ aspectRatio: picture.frame }}
              />
              <span className="absolute right-0 bottom-0 bg-home-deep/90 px-4 py-2 font-display text-[14px]/[18px] font-semibold text-white transition-colors group-hover:bg-home-teal group-hover:text-home-on-teal">
                {picture.linkText}
              </span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
