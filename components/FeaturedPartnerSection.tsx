import Image from "next/image";

/** The partner beside the FAQ on the homepage. */
export function FeaturedPartnerSection() {
  return (
    <div>
      <h3 className="mt-8 font-display text-[17px] font-semibold text-home-ink">
        Featured partner
      </h3>
      <Image
        src="/imgs/home/stagelight.webp"
        alt="StagelightSMP"
        width={640}
        height={491}
        className="mt-3.5 h-[120px] w-[156px]"
      />
      <p className="mt-3">
        Jackfilms runs StagelightSMP on Foxomy.{" "}
        <a
          href="https://foxomy.com/billing/submitticket.php?step=2&deptid=2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-home-link underline hover:text-home-ink"
        >
          Partnerships
        </a>
      </p>
    </div>
  );
}
