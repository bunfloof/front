import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/utils";

const ALL_REVIEWS = "https://bestminecrafthosts.net/foxomy";

// Word for word from components/ReviewsSection.tsx. Tet's is shortened at the
// start and the end.
const reviews = [
  {
    name: "Extra_Tutor_6205",
    source: "Reddit",
    text: "We use Foxomy for our server and it runs great. They’ve setup crossplay with the combination of GeyserMC and floodgate when we were struggling to set them up, so their support team is awesome.",
  },
  {
    name: "Tet",
    source: "Discord",
    text: "…works great, (starts and turns off quickly, tps is stable 20 with 272 mods) and someone was able to support me with my server at unnatural hours 1-4am for them.",
  },
  {
    name: "Origins",
    source: "Reddit",
    text: "I use Foxomy, they have reasonable prices if not the best prices that I’ve seen compared to everyone else and their support team is great.",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-4 pt-[84px]">
      <SectionTitle scribble="support" className="mb-8">
        What our customers say
      </SectionTitle>
      <div className="grid items-start gap-x-14 gap-y-[34px] min-[860px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
        {reviews.map((review, i) => (
          <blockquote key={review.name}>
            <p
              className={cn(
                "font-display font-light text-pretty text-home-ink",
                i === 0 ? "text-[23px]/[1.45]" : "text-[17px]/[1.45]"
              )}
            >
              &ldquo;{review.text}&rdquo;
            </p>
            <footer className="mt-3.5">
              <strong className="font-display font-semibold text-home-ink">
                {review.name}
              </strong>
              , {review.source}
            </footer>
          </blockquote>
        ))}
      </div>
      <p className="mt-7">
        <a
          href={ALL_REVIEWS}
          target="_blank"
          rel="noopener noreferrer"
          className="text-home-link underline hover:text-home-ink"
        >
          Read all reviews
        </a>
      </p>
    </section>
  );
}
