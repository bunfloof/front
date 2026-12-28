import Link from "next/link";
import { Button } from "@/components/ui/button";

export function GuaranteeSection() {
  return (
    <section className="home-edge-guarantee relative -mt-4 bg-home-teal pt-3.5 text-home-on-teal">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 pt-4 pb-[30px]">
        <p className="font-display text-[20px]/[1.3] font-light">
          180-day money-back guarantee. We&apos;ve never denied a refund
          request.
        </p>
        <Button variant="ink" size="compact" asChild>
          <Link href="#plans">View plans</Link>
        </Button>
      </div>
    </section>
  );
}
