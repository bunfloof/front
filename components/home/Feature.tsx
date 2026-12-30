import { Fragment } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { DemoLink } from "@/components/home/PanelDemo";
import { FoldList } from "@/components/home/FoldList";
import { cn } from "@/lib/utils";
import {
  type Feature,
  type ListFeature,
  type PictureFeature,
  insideOf,
  targetOf,
} from "@/lib/panelFeatures";

// The pieces the feature sections are made of. What they say and where they
// lead is in lib/panelFeatures.ts.

/** Marks a name that opens in the live demo. Sized by the text beside it. */
function OpenIcon({ className }: { className?: string }) {
  return (
    <ExternalLink
      aria-hidden
      strokeWidth={2.25}
      className={cn("inline-block size-[0.8em] shrink-0", className)}
    />
  );
}

/** A name with the icon after it, kept on the same line as the last word. */
function NameWithIcon({ name, className }: { name: string; className?: string }) {
  const lastSpace = name.lastIndexOf(" ") + 1;
  return (
    <>
      {name.slice(0, lastSpace)}
      <span className="whitespace-nowrap">
        {name.slice(lastSpace)}
        <OpenIcon className={cn("ml-[0.3em]", className)} />
      </span>
    </>
  );
}

/** The smaller features inside one, as a line of links. */
export function InsideLinks({
  feature,
  className,
}: {
  feature: Feature;
  className?: string;
}) {
  if (!feature.inside) return null;
  return (
    <p className={cn("home-inside", className)}>
      {feature.inside.map((item, i) => {
        const { name, to } = insideOf(feature, item);
        return (
          <Fragment key={name}>
            {i > 0 && ", "}
            {to ? (
              <DemoLink to={to} name={feature.name}>
                {name}
              </DemoLink>
            ) : (
              name
            )}
          </Fragment>
        );
      })}
    </p>
  );
}

/** Screenshot with an "Open" tag in its corner. Goes inside a DemoLink. */
export function FeaturePicture({
  picture,
}: {
  picture: PictureFeature["picture"];
}) {
  return (
    <span className="home-cut-shot relative block overflow-hidden">
      <Image
        src={picture.src}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        className="block w-full object-cover"
        style={{
          aspectRatio: picture.frame,
          objectPosition: picture.position ?? "50% 0",
        }}
      />
      <span className="absolute right-0 bottom-0 flex items-center gap-2 bg-home-deep/90 py-2 pr-4 pl-3.5 font-display text-[14px]/[18px] font-semibold text-white transition-colors group-hover:bg-home-teal group-hover:text-home-on-teal">
        Open
        <OpenIcon className="size-[15px]" />
      </span>
    </span>
  );
}

/**
 * Name of a feature with a picture, with the icon that says it opens. Goes
 * inside a DemoLink, and looks like the links in FeatureList, only bigger.
 */
export function FeatureTitle({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "font-display text-[21px]/[1.3] font-semibold text-home-link underline group-hover:text-home-ink",
        className
      )}
    >
      <NameWithIcon name={children} className="align-[-0.04em]" />
    </h3>
  );
}

/** Picture, name, sentence and links, on top of each other. */
export function FeatureBlock({
  feature,
  className,
}: {
  feature: PictureFeature;
  className?: string;
}) {
  return (
    <div className={className}>
      <DemoLink
        to={{ path: feature.path, launch: feature.launch }}
        name={feature.name}
        className="group block"
      >
        <FeaturePicture picture={feature.picture} />
        <FeatureTitle className="mt-[18px] mb-1.5">{feature.name}</FeatureTitle>
      </DemoLink>
      <p className="max-w-[560px]">{feature.text}</p>
      <InsideLinks feature={feature} className="mt-2" />
    </div>
  );
}

const columnClass = {
  1: "",
  2: "min-[860px]:grid-cols-2",
  4: "min-[860px]:grid-cols-3 min-[1100px]:grid-cols-4",
};

/** The icon in front of a feature in a list. The name says what it is. */
function ListIcon({ icon }: { icon: string }) {
  return (
    <Image
      src={`/icons/silk/${icon}.png`}
      alt=""
      width={16}
      height={16}
      className="absolute top-1 left-0 size-4"
    />
  );
}

/** Features without a picture, in columns. One column on phones. */
export function FeatureList({
  features,
  columns,
  fold,
  className,
}: {
  features: ListFeature[];
  columns: keyof typeof columnClass;
  /** Start with four on phones, behind a "Show all" button. */
  fold?: boolean;
  className?: string;
}) {
  const listClass = cn(
    "grid grid-cols-1 gap-[18px] min-[860px]:gap-x-9 min-[860px]:gap-y-6",
    columnClass[columns],
    className
  );
  const items = features.map((feature) => {
    const to = targetOf(feature);
    return (
      <li key={feature.name} className="relative pl-[26px]">
        <h4 className="font-display text-[16px]/[1.55] font-semibold">
          {to ? (
            <DemoLink
              to={to}
              name={feature.name}
              className="text-home-link underline hover:text-home-ink"
            >
              <ListIcon icon={feature.icon} />
              <NameWithIcon name={feature.name} className="align-[-0.05em]" />
            </DemoLink>
          ) : (
            <>
              <ListIcon icon={feature.icon} />
              {feature.name}
            </>
          )}
        </h4>
        {feature.text && <p>{feature.text}</p>}
        <InsideLinks feature={feature} className="mt-0.5" />
      </li>
    );
  });

  return fold ? (
    <FoldList count={features.length} className={listClass}>
      {items}
    </FoldList>
  ) : (
    <ul className={listClass}>{items}</ul>
  );
}
