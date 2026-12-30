import { FeatureBlock, FeatureList } from "@/components/home/Feature";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/utils";
import {
  type PictureFeature,
  minecraftFeatures,
  minecraftHighlights,
  otherFeatures,
  toolFeatures,
  toolHighlights,
} from "@/lib/panelFeatures";

/** Features with pictures, side by side. A row to swipe on phones. */
function Highlights({
  features,
  className,
}: {
  features: PictureFeature[];
  className: string;
}) {
  return (
    <div
      className={cn(
        "-mx-5 grid snap-x snap-proximity auto-cols-[84%] grid-flow-col items-start gap-4 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] min-[860px]:mx-0 min-[860px]:grid-flow-row min-[860px]:auto-cols-auto min-[860px]:overflow-visible min-[860px]:px-0",
        className
      )}
    >
      {features.map((feature) => (
        <FeatureBlock
          key={feature.name}
          feature={feature}
          className="snap-start"
        />
      ))}
    </div>
  );
}

export function MinecraftSection() {
  return (
    <section id="minecraft" className="scroll-mt-4 pt-[84px]">
      <SectionTitle scribble="panel" className="mb-[30px]">
        Modpacks, mods and versions
      </SectionTitle>
      <Highlights
        features={minecraftHighlights}
        className="min-[860px]:grid-cols-2 min-[860px]:gap-x-10 min-[860px]:gap-y-[46px]"
      />
      <FeatureList
        features={minecraftFeatures}
        columns={4}
        fold
        className="mt-12"
      />
    </section>
  );
}

export function ServerToolsSection() {
  return (
    <section id="tools" className="scroll-mt-4 pt-[84px]">
      <SectionTitle scribble="hardware" className="mb-[30px]">
        Server tools
      </SectionTitle>
      <Highlights
        features={toolHighlights}
        className="min-[860px]:grid-cols-3 min-[860px]:gap-x-[34px] min-[860px]:gap-y-10"
      />
      <FeatureList features={toolFeatures} columns={4} className="mt-12" />
    </section>
  );
}

export function EverythingElseSection() {
  return (
    <section id="everything" className="scroll-mt-4 pt-[84px]">
      <SectionTitle scribble="locations" className="mb-[30px]">
        Everything else in the panel
      </SectionTitle>
      <FeatureList features={otherFeatures} columns={4} fold />
      {/* The license of the icons in these lists asks for this link */}
      <p className="mt-9 text-[13px] text-home-muted">
        Icons:{" "}
        <a
          href="https://github.com/markjames/famfamfam-silk-icons"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-[3px] hover:text-home-ink"
        >
          Silk by Mark James
        </a>
      </p>
    </section>
  );
}
