import { cn } from "@/lib/utils";
import { timeline } from "@/lib/timeline";

const most = Math.max(...timeline.map(({ customers }) => customers));

/**
 * Customers at the end of each year, one bar per year. The heights are to
 * scale, and every bar leads to its year further down the page.
 */
export function CustomerChart({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <ol className="flex">
        {timeline.map(({ year, customers }, i) => {
          const share = customers / most;
          return (
            <li key={year} className="flex-1">
              <a
                href={`#${year}`}
                aria-label={`${year}: ${customers.toLocaleString("en-US")} customers`}
                className="group block text-center font-display font-semibold"
              >
                <span className="flex h-[210px] flex-col items-center justify-end border-b border-white/25 min-[860px]:h-[350px]">
                  <span className="mb-1.5 text-[13px]/[18px] text-white min-[860px]:text-[17px]/[24px]">
                    {customers.toLocaleString("en-US")}
                  </span>
                  {/* 180px and 316px are what the number above leaves free */}
                  <span
                    className="block w-7 overflow-hidden [--bar:180px] min-[860px]:w-16 min-[860px]:[--bar:316px]"
                    style={{ height: `max(2px, calc(var(--bar) * ${share}))` }}
                  >
                    <span
                      className="block h-full bg-home-teal fill-mode-backwards duration-700 ease-out group-hover:bg-home-teal-hover motion-safe:animate-in motion-safe:slide-in-from-bottom-full"
                      style={{ animationDelay: `${i * 70}ms` }}
                    />
                  </span>
                </span>
                <span
                  className={cn(
                    "block pt-2 text-[13px]/[20px] text-[#C5CAD1] underline decoration-white/30 underline-offset-[3px]",
                    "group-hover:text-white group-hover:decoration-current min-[860px]:text-[15px]/[24px]"
                  )}
                >
                  {year}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-2 text-center text-[13px]">
        Customers at the end of each year
      </figcaption>
    </figure>
  );
}
