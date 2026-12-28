import Image from "next/image";

/** Small partner box that sits beside the FAQ on the homepage. */
export function FeaturedPartnerSection() {
  return (
    <div className="home-cut-partner bg-home-box">
      <div className="flex aspect-[16/7] w-full items-center justify-center bg-home-slot">
        <Image
          src="/imgs/jackfilms/stagelightsmp.png"
          alt="StagelightSMP"
          width={961}
          height={738}
          className="h-[82%] w-auto"
        />
      </div>
      <p className="px-3 py-2.5 text-[13px]/[1.45]">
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
