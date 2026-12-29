// The live demo of the panel: where it is, and the addresses the homepage
// opens in it. The window itself is components/PanelDemoSection.tsx.

export const DEMO_ORIGIN = "https://demo.foxomy.com";

// The one server in the demo. Nearly every link opens one of its pages, so
// change this if the demo server is recreated.
export const DEMO_SERVER = "/server/a7f974e7";

// The folder of the demo server's active world, which the links into a world
// need by name. If a visitor renames or deletes it, those links end on "That
// world is not on the server any more" until the demo is reset, this line is
// changed, or the demo's script corrects the name itself.
const DEMO_WORLD = "world2";

/** A tab of the demo's active world: "map", "selector", "amulet"... */
export const worldTab = (tab: string) =>
  `${DEMO_SERVER}/worlds?world=${DEMO_WORLD}&tab=${tab}`;

// Programs the demo is asked to open (launch) as one of the panel's own
// draggable windows, on top of going to the page they belong to. These ids are
// also in the demo's panel-demo-embed.js (LAUNCH). A demo that does not know
// "launch" ignores it and shows that page.
// World Map, MCA Selector and Amulet need no launch: they are a part of their
// page. Nor does the Importer: its address opens its window.
export type Program = "vscode" | "serverpackcreator" | "heidisql";

/** A place in the demo. */
export interface DemoTarget {
  path: string;
  launch?: Program;
}

// The theme the demo opens in, under the id the panel uses for it. It has to be
// on the demo's own list (THEMES in its panel-demo-embed.js). Without one the
// demo opens in whatever theme its last visitor picked. Visitors change it in
// the demo itself, on its first page.
const DEMO_THEME = "ampere";

/**
 * Address of a place in the demo. "keepTheme" leaves out the theme, so that a
 * browser that has the demo open already stays in the one it is showing.
 */
export function demoUrl(
  { path, launch }: DemoTarget,
  { keepTheme = false } = {}
) {
  const url = new URL(path, DEMO_ORIGIN);
  if (!keepTheme) url.searchParams.set("theme", DEMO_THEME);
  if (launch) url.searchParams.set("launch", launch);
  return url.href;
}
