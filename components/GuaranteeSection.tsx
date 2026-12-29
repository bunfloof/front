import Link from "next/link";
import { Button } from "@/components/ui/button";

export function GuaranteeSection() {
  return (
    <section className="bg-home-teal text-home-on-teal">
      <div className="home-container flex flex-wrap items-center justify-between gap-x-8 gap-y-3.5 pt-[22px] pb-3.5">
        <p className="font-display text-[23px]/[1.35] font-light text-pretty">
          180-day money-back guarantee. We&rsquo;ve never denied a refund
          request.
        </p>
        <Button variant="ink" size="home" asChild>
          <Link href="#plans">View plans</Link>
        </Button>
      </div>
    </section>
  );
}
