import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  FeatureBlock,
  FeatureList,
  FeaturePicture,
  FeatureTitle,
  InsideLinks,
} from "@/components/home/Feature";
import { DemoLink } from "@/components/home/PanelDemo";
import { SectionEdge } from "@/components/ui/section-edge";
import { SectionTitle } from "@/components/ui/section-title";
import {
  playerFeatures,
  playerInventory,
  worldDownloads,
  worldFeatures,
  worldMap,
  worldPrograms,
} from "@/lib/panelFeatures";

export function WorldsSection() {
  return (
    <section id="worlds" className="relative scroll-mt-16">
      <div className="home-container grid items-start gap-x-[60px] pt-[52px] pb-[34px] min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,620px)] min-[860px]:pt-[46px]">
        <div>
          <SectionTitle scribble="services" className="mb-[26px]">
            Fly through your world in 3D
          </SectionTitle>
        </div>
        <div>
          <p>{worldMap.text}</p>
          <InsideLinks feature={worldMap} className="mt-2" />
        </div>
      </div>

      {/* World Map, over the whole width of the page */}
      <DemoLink
        to={{ path: worldMap.path }}
        name={worldMap.name}
        className="group relative block"
      >
        <span className="relative block">
          {/* On phones a closer picture: names and chat are too small to read
              in the wide one */}
          <picture>
            <source
              media="(max-width: 639px)"
              srcSet={worldMap.picture.phone}
            />
            <Image
              src={worldMap.picture.src}
              alt={worldMap.picture.alt}
              width={worldMap.picture.width}
              height={worldMap.picture.height}
              className="block aspect-[4/3] w-full object-cover min-[640px]:aspect-[2000/833]"
            />
          </picture>
          <SectionEdge shape="b" className="fill-home-page" />
        </span>
        {/* Under the picture on small screens, where it would cover players */}
        <span className="block min-[860px]:absolute min-[860px]:inset-x-0 min-[860px]:bottom-[calc(clamp(34px,6.6vw,150px)+14px)]">
          <span className="home-container flex">
            <span className="home-cut-button inline-flex items-center gap-2 bg-home-teal px-5 font-display text-[15px]/[40px] font-semibold text-home-on-teal group-hover:bg-home-teal-hover">
              Open World Map
              <ExternalLink aria-hidden className="size-4" strokeWidth={2.25} />
            </span>
          </span>
        </span>
      </DemoLink>

      <div className="home-container pt-[34px] pb-[calc(8vw+48px)] min-[860px]:pb-[calc(6.6vw+48px)]">
        <div className="grid gap-x-10 gap-y-[46px] min-[860px]:grid-cols-2">
          {worldPrograms.map((feature) => (
            <FeatureBlock key={feature.name} feature={feature} />
          ))}
        </div>

        <div className="mt-14 grid items-center gap-x-12 gap-y-[30px] min-[860px]:grid-cols-2 min-[1100px]:grid-cols-[minmax(0,700px)_minmax(0,1fr)]">
          <DemoLink
            to={{ path: playerInventory.path }}
            name="player inventories"
            className="group block"
          >
            <FeaturePicture picture={playerInventory.picture} />
          </DemoLink>
          <div>
            <DemoLink
              to={{ path: playerInventory.path }}
              name="player inventories"
              className="group block"
            >
              <FeatureTitle className="mb-1.5">
                {playerInventory.name}
              </FeatureTitle>
            </DemoLink>
            <p>{playerInventory.text}</p>
            <InsideLinks feature={playerInventory} className="mt-2" />
            <FeatureList
              features={playerFeatures}
              columns={1}
              className="mt-[26px] min-[860px]:gap-y-4"
            />
          </div>
        </div>

        <h3 className="mt-14 mb-5 border-t border-home-line pt-7 font-display text-[21px]/[1.3] font-semibold text-home-ink">
          Also in Worlds
        </h3>
        <div className="grid items-start gap-x-14 gap-y-10 min-[860px]:grid-cols-2 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,500px)]">
          <div>
            <FeatureList features={worldFeatures} columns={2} fold />
          </div>
          <FeatureBlock feature={worldDownloads} />
        </div>
      </div>
      <SectionEdge shape="c" className="fill-white" />
    </section>
  );
}
