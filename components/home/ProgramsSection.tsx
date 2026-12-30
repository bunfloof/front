import {
  FeatureBlock,
  FeaturePicture,
  FeatureTitle,
  InsideLinks,
} from "@/components/home/Feature";
import { DemoLink } from "@/components/home/PanelDemo";
import { SectionTitle } from "@/components/ui/section-title";
import {
  serverPackCreator,
  smallerPrograms,
  vsCode,
} from "@/lib/panelFeatures";

export function ProgramsSection() {
  const spc = {
    path: serverPackCreator.path,
    launch: serverPackCreator.launch,
  };
  return (
    <section id="programs" className="scroll-mt-24">
      <SectionTitle scribble="locations" className="mb-5">
        Your favorite programs already in the panel
      </SectionTitle>
      <p className="mb-[30px] max-w-[760px]">
        These are real screenshots from the panel. They open as windows and work on your server&rsquo;s own files, so you
        don&rsquo;t need to download or install anything. Keep several open and
        they stay there while you go from page to page.
      </p>
      <div className="grid items-start gap-10 min-[860px]:grid-cols-[minmax(0,1.72fr)_minmax(0,1fr)]">
        <div>
          <FeatureBlock feature={vsCode} />
          <div className="mt-10 grid items-start gap-x-7 gap-y-[18px] min-[860px]:grid-cols-[minmax(0,330px)_minmax(0,1fr)]">
            <DemoLink
              to={spc}
              name={serverPackCreator.name}
              className="group hidden min-[860px]:block"
            >
              <FeaturePicture picture={serverPackCreator.picture} />
            </DemoLink>
            <div>
              <DemoLink
                to={spc}
                name={serverPackCreator.name}
                className="group block"
              >
                <FeatureTitle className="mb-1.5">
                  {serverPackCreator.name}
                </FeatureTitle>
              </DemoLink>
              <p>{serverPackCreator.text}</p>
              <InsideLinks feature={serverPackCreator} className="mt-2" />
            </div>
          </div>
        </div>
        <div className="grid gap-9">
          {smallerPrograms.map((feature) => (
            <FeatureBlock key={feature.name} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
