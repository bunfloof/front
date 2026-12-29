import { ReactNode } from "react";
import { FeaturedPartnerSection } from "@/components/FeaturedPartnerSection";
import { LatestNews } from "@/components/LatestNews";
import { SectionTitle } from "@/components/ui/section-title";

interface FAQ {
  question: string;
  answer: ReactNode;
}

const faqs: FAQ[] = [
  {
    question: "How soon will I receive my server?",
    answer:
      "Your server is provisioned automatically, immediately after payment is confirmed. If you misspelled your email address, please contact support.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 180-day money-back and 100% satisfaction guarantee. If you're not satisfied for any reason, contact us. We have never denied a refund request.",
  },
  {
    question: "Can I upgrade or downgrade my server?",
    answer:
      "Yes, at any time through your client panel. Upgrades apply instantly. For downgrades, the remaining credit goes to your account balance.",
  },
  {
    question: "What are your server specifications?",
    answer:
      "Premium servers run on Intel Core i9-14900KS and Core Ultra 9 285K processors. Budget servers run on Ryzen 9 9950X3D processors. All servers have DDR5 RAM and NVMe SSD storage.",
  },
  {
    question: "Do you offer DDoS protection?",
    answer:
      "Yes, on every server. Our in-house mitigation withstands at least 40 Gbps and 35 Mpps with a response time under one second. Larger attacks are temporarily routed to protected upstream partners.",
  },
  {
    question: "How do I contact support?",
    answer: (
      <>
        Our team is available 24/7. Use the{" "}
        <a
          href="https://foxomy.com/billing/submitticket.php?step=2&deptid=2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-home-link underline hover:text-home-ink"
        >
          ticket system
        </a>{" "}
        for general questions or the emergency contact for urgent issues. We
        also offer personal Discord support from your panel.
      </>
    ),
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="grid scroll-mt-4 items-start gap-x-[72px] gap-y-10 pt-[76px] min-[860px]:grid-cols-[minmax(0,1fr)_310px]"
    >
      <div>
        <SectionTitle scribble="faq" className="mb-[26px]">
          Frequently asked questions
        </SectionTitle>
        {/* Native disclosure: every answer starts closed and works without JS. */}
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group border-b border-home-line first-of-type:border-t"
          >
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-[13px] text-[14.5px] text-home-ink [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span aria-hidden className="group-open:hidden">
                +
              </span>
              <span aria-hidden className="hidden group-open:inline">
                &minus;
              </span>
            </summary>
            <p className="pr-6 pb-4">{faq.answer}</p>
          </details>
        ))}
      </div>
      <aside>
        <LatestNews />
        <FeaturedPartnerSection />
      </aside>
    </section>
  );
}
