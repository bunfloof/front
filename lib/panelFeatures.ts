// Every feature of the panel that the homepage lists. The sections under
// components/home only draw these lists: to add a feature, add a line here.
//
//   name     what it is called on the page
//   path     the page of the live demo it opens. Leave it out for something
//            the demo cannot show: it is then plain text.
//   launch   the program the demo should open there, if it is one
//   text     a sentence about it
//   picture  a screenshot, in public/imgs/home
//   icon     for a feature without a picture: a file in public/icons/silk,
//            without ".png". These are the Silk icons by Mark James, 16 pixels
//            wide. There are 1,000: take more from
//            https://github.com/markjames/famfamfam-silk-icons
//            They are free, but their license (CC BY 2.5) asks for the credit
//            link at the end of EverythingElseSection. Keep it while any of
//            them is on the page.
//   inside   smaller features that live in this one. A plain string opens the
//            same page as the feature; use { name, path } for another page and
//            { name, path: null } for what the demo cannot show.

import {
  DEMO_SERVER,
  worldTab,
  type DemoTarget,
  type Program,
} from "./panelDemo";

export type InsideFeature = string | { name: string; path: string | null };

export interface Feature {
  name: string;
  path?: string;
  launch?: Program;
  text?: string;
  inside?: InsideFeature[];
}

/** A feature without a picture, in a list. It gets a small icon instead. */
export interface ListFeature extends Feature {
  icon: string;
}

export interface PictureFeature extends Feature {
  path: string;
  picture: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** World Map only: a closer picture (4:3) for phones. */
    phone?: string;
    /** Shape of the frame, as width / height, and what stays in view. */
    frame: string;
    position?: string;
  };
}

/** Where a feature opens in the demo, or null if the demo cannot show it. */
export function targetOf(feature: Feature): DemoTarget | null {
  return feature.path === undefined
    ? null
    : { path: feature.path, launch: feature.launch };
}

/** The same for one of the features inside it. */
export function insideOf(feature: Feature, item: InsideFeature) {
  if (typeof item === "string") return { name: item, to: targetOf(feature) };
  return {
    name: item.name,
    to: item.path === null ? null : { path: item.path },
  };
}

const page = (path: string) => `${DEMO_SERVER}${path}`;
const notInDemo = (name: string) => ({ name, path: null });

// ============================================
// WORLDS
// ============================================

export const worldMap: PictureFeature = {
  name: "World Map",
  path: worldTab("map"),
  text: "Compared to Palantir, a built-in live map of your world that shows what your players are doing just like in the game. You don’t need a plugin or mod for it.",
  picture: {
    src: "/imgs/home/tool-worldmap.webp",
    phone: "/imgs/home/tool-worldmap-phone.webp",
    alt: "World Map showing a giant fox built out of wool, with players in front of it and what they say in chat above their heads",
    width: 2000,
    height: 833,
    frame: "auto",
  },
  inside: [
    "Free flight",
    "Straight from above",
    "Caves and the Nether",
    "Mobs",
    "Readable signs",
    "Follow a player",
    "Share a link to a view",
  ],
};

export const worldPrograms: PictureFeature[] = [
  {
    name: "MCA Selector",
    path: worldTab("selector"),
    text: "Find chunks by the time players spent there, block filters, biomes and mobs, then delete them or change them.",
    picture: {
      src: "/imgs/home/tool-mca.webp",
      alt: "MCA Selector showing a world from above, with rivers and forest",
      width: 1000,
      height: 625,
      frame: "16/10",
    },
    inside: [
      "Filter chunks",
      "Change fields",
      "Replace blocks",
      "Color overlays",
      "Look below the surface",
      "Import and export selections",
    ],
  },
  {
    name: "Amulet",
    path: worldTab("amulet"),
    text: "A commercial license of the 3D editor for the blocks in your world. Copy, paste, fill and replace, undo what you don’t like, and save when it’s right. Compatible with Java and Bedrock worlds.",
    picture: {
      src: "/imgs/home/tool-amulet.webp",
      alt: "Amulet with a selection box over a forest",
      width: 1280,
      height: 800,
      frame: "16/10",
    },
    inside: [
      "Copy, turn and paste",
      "Fill and replace",
      "Paint biomes",
      "Import a schematic",
      "Export a build",
      "Bring in chunks from another world",
    ],
  },
];

export const playerInventory: PictureFeature = {
  name: "Open a player’s inventory",
  path: worldTab("players"),
  text: "Move items around, or pick new ones from the list of everything in Minecraft, including modded items.",
  picture: {
    src: "/imgs/home/tool-player.webp",
    alt: "A player’s inventory with diamond armor, next to a list of every item in the game",
    width: 792,
    height: 495,
    frame: "792/495",
  },
  inside: [
    "Ender chest",
    "Enchantments",
    "Repair an item",
    "Health and food",
    "Move to spawn",
    "All of their data",
    "Undo the last save",
  ],
};

export const playerFeatures: ListFeature[] = [
  {
    name: "Players",
    icon: "user",
    path: worldTab("players"),
    inside: [
      "Kick",
      "Ban",
      "Whitelist",
      "Operators",
      "Many at once",
      "Other accounts",
      "Reset a player",
    ],
  },
  {
    name: "Player activity",
    icon: "chart_bar",
    path: page("/worlds?view=activity"),
    inside: [
      "Who played when",
      "IP addresses",
      {
        name: "Advancements",
        path: page("/worlds?view=activity&show=advancements"),
      },
      { name: "Busy hours", path: page("/worlds?view=activity&show=hours") },
    ],
  },
  {
    name: "Invite links",
    icon: "email_link",
    path: page("/worlds"),
    text: "Friends type their name and are on the whitelist, even while the server is off.",
  },
];

export const worldFeatures: ListFeature[] = [
  {
    name: "Your worlds",
    icon: "world",
    path: page("/worlds"),
    inside: [
      "Create",
      "Upload",
      "Switch",
      "Duplicate",
      "Rename",
      "Download",
      "Delete",
    ],
  },
  {
    name: "Overview",
    icon: "weather_sun",
    path: worldTab("overview"),
    inside: ["Time", "Weather", "Difficulty", "Seed", "Spawn in 3D"],
  },
  {
    name: "Dimensions",
    icon: "layers",
    path: worldTab("dimensions"),
    inside: ["Reset the Nether", "Reset the End", "Download just one"],
  },
  {
    name: "Data packs",
    icon: "page_white_zip",
    path: worldTab("packs"),
    inside: ["Turn on and off", "Upload"],
  },
  {
    name: "Trim",
    icon: "cut_red",
    path: worldTab("trim"),
    inside: ["See what would go", "Keep chests and animals", "Protect a place"],
  },
  {
    name: "Repair",
    icon: "wrench",
    path: worldTab("repair"),
    inside: [
      "Find broken chunks",
      "Save what can be saved",
      "Keeps the old files",
    ],
  },
  {
    name: "Game rules",
    icon: "book_open",
    path: worldTab("advanced"),
    inside: ["On and off while you play", "Search"],
  },
  {
    name: "NBT editor",
    icon: "page_white_edit",
    path: worldTab("advanced"),
    inside: ["level.dat", "Search and edit", "Undo the last save"],
  },
];

export const worldDownloads: PictureFeature = {
  name: "Maps from CurseForge",
  path: page("/worlds?view=maps"),
  text: "Thousands of maps to choose from. Press Play and your server restarts into the map without deleting your current world.",
  picture: {
    src: "/imgs/home/feature-maps.webp",
    alt: "A gallery of Minecraft maps to install",
    width: 1240,
    height: 576,
    frame: "1240/576",
    position: "0 0",
  },
  inside: ["Adventure", "Parkour", "Puzzle", "Minigames", "Start a map over"],
};

// ============================================
// PROGRAMS
// ============================================

export const vsCode: PictureFeature = {
  name: "VS Code",
  // This page is VS Code over the whole panel. With "launch" the demo opens it
  // as a window over the Files page instead.
  path: page("/vscode"),
  launch: "vscode",
  text: "The full-featured VS Code with your game console as its terminal. Install extensions like Claude Code or Codex, sign in with your own subscription, and it can read your logs, write a data pack, plugin, mod, or change your configs.",
  picture: {
    src: "/imgs/home/tool-vscode.webp",
    alt: "VS Code with a server’s config file open and the server console below it",
    width: 1280,
    height: 800,
    frame: "16/10",
  },
  inside: [
    "Game console",
    "Extensions",
    "Themes",
    "File history",
    "Extract and compress",
    "CPU, memory and disk in the bottom bar",
    notInDemo("Linux terminal"),
    notInDemo("Git"),
    notInDemo("Claude Code"),
  ],
};

export const serverPackCreator: PictureFeature = {
  name: "ServerPackCreator",
  path: page("/modpacks/serverpack"),
  launch: "serverpackcreator",
  text: "For people who make modpacks, it turns a pack made for players into a server pack you can share.",
  picture: {
    src: "/imgs/home/tool-spc.webp",
    alt: "ServerPackCreator with its list of settings",
    width: 1160,
    height: 700,
    frame: "1160/700",
    position: "0 0",
  },
  inside: ["Leaves out client mods", "Start scripts", "52 color themes"],
};

export const smallerPrograms: PictureFeature[] = [
  {
    name: "HeidiSQL",
    path: page("/databases"),
    launch: "heidisql",
    text: "Manage your databases with a familiar interface. It can also copy a database straight over from your old host.",
    picture: {
      src: "/imgs/home/tool-heidi.webp",
      alt: "HeidiSQL showing the columns of a table",
      width: 1280,
      height: 800,
      frame: "16/10",
    },
    inside: [
      "Edit tables",
      "Edit rows",
      "Run queries",
      "Import and export",
      "Find text everywhere",
      notInDemo("Import from another host"),
    ],
  },
  {
    // This address opens the Importer's window over the file manager.
    name: "Server Importer",
    path: page("/importer"),
    text: "Moves your files from your old host to here. You can close your browser while it copies in the background.",
    picture: {
      src: "/imgs/home/tool-importer.webp",
      alt: "The Importer’s login window in front of two lists of files",
      width: 1160,
      height: 700,
      frame: "1160/700",
    },
    inside: [
      "SFTP and FTP",
      "Drag and drop",
      "Compare folders",
      "Pause and resume",
    ],
  },
];

// ============================================
// MODPACKS, MODS AND VERSIONS
// ============================================

export const minecraftHighlights: PictureFeature[] = [
  {
    name: "Why did it crash?",
    path: page("/console/crashes"),
    text: "The panel reads the crash, tells you the reason in plain words and gives you a button that fixes it. It knows the common causes, like a missing mod or the wrong Java.",
    picture: {
      src: "/imgs/home/tool-crash.webp",
      alt: "A crash explained as Fabric API is missing, with the fix marked as done",
      width: 976,
      height: 610,
      frame: "976/540",
    },
    inside: ["Crash history", "The full log", "Install what’s missing"],
  },
  {
    name: "Modpacks from six places",
    path: page("/modpacks"),
    text: "Modrinth, CurseForge, Feed The Beast, Technic, Voids Wrath, and ATLauncher. The panel picks the correct Java version and filters client-sided only mods.",
    picture: {
      src: "/imgs/home/feature-packs.webp",
      alt: "A list of modpacks with search and filters",
      width: 1240,
      height: 576,
      frame: "976/540",
      position: "0 0",
    },
    inside: [
      { name: "Build your own pack", path: page("/modpacks/build") },
      { name: "Upload a pack", path: page("/modpacks/own") },
      { name: "Install from a link", path: page("/modpacks/own") },
      { name: "CurseForge profile code", path: page("/modpacks/own") },
      notInDemo("Export yours as a modpack"),
    ],
  },
];

export const minecraftFeatures: ListFeature[] = [
  {
    name: "Versions",
    icon: "tag_blue",
    path: page("/versions"),
    inside: [
      { name: "Paper", path: page("/versions/paper") },
      { name: "Fabric", path: page("/versions/fabric") },
      { name: "Forge", path: page("/versions/forge") },
      { name: "NeoForge", path: page("/versions/neoforge") },
      { name: "Purpur", path: page("/versions/purpur") },
      { name: "Velocity", path: page("/versions/velocity") },
      "and 22 more",
    ],
  },
  {
    name: "Mods",
    icon: "bricks",
    path: page("/mods"),
    inside: [
      "Modrinth",
      "CurseForge",
      "Update all",
      "Turn one off",
      "Find problems",
    ],
  },
  {
    name: "Plugins",
    icon: "plugin",
    path: page("/plugins"),
    inside: ["Modrinth", "Hangar", "SpigotMC", "CurseForge"],
  },
  {
    name: "Data packs",
    icon: "page_white_zip",
    path: page("/datapacks"),
    inside: ["Modrinth", "CurseForge"],
  },
  {
    name: "Crossplay and voice chat",
    icon: "phone_sound",
    path: page("/mods"),
    text: "One window sets up Geyser, so friends on phones and consoles can join, or voice chat in the game.",
  },
  // The demo runs a Java server, so it cannot show anything for Bedrock.
  {
    name: "Bedrock worlds",
    icon: "world_go",
    inside: [
      ".mcworld in and out",
      "3D World Map",
      "Amulet",
      "Player inventories",
      "Game rules",
      "Allowlist",
    ],
  },
  {
    name: "Bedrock add-ons",
    icon: "package_add",
    inside: ["CurseForge", "Your own files", "Texture packs", "Experiments"],
  },
  {
    name: "Bedrock versions",
    icon: "tag_green",
    inside: ["Every release back to 1.19.30", "Previews"],
  },
];

// ============================================
// SERVER TOOLS
// ============================================

export const toolHighlights: PictureFeature[] = [
  {
    name: "Type your MOTD into the server list",
    path: page("/overview"),
    text: "A pixel-perfect MOTD editor. Pick colors, symbols, gradients, and upload any picture for the server icon.",
    picture: {
      src: "/imgs/home/tool-motd.webp",
      alt: "The MOTD editor with Welcome to the den! typed into a server list entry",
      width: 800,
      height: 500,
      frame: "16/9",
    },
    inside: [
      "Server icon",
      "Resource pack",
      "Player slots",
      "server.properties as a form",
      "Set up automatic backups",
    ],
  },
  {
    name: "TAB autocomplete for commands",
    path: page(""),
    text: "Press Tab just like in the game. It knows your version, mods, plugins, and players via memory injection.",
    picture: {
      src: "/imgs/home/tool-tab.webp",
      alt: "The console suggesting diamond items while a give command is typed",
      width: 962,
      height: 480,
      frame: "16/9",
      position: "0 100%",
    },
    inside: [
      "Search",
      "Command history",
      "Open in its own window",
      { name: "Usage history", path: page("/console/history") },
    ],
  },
  {
    name: "Server splitter",
    path: "/account/split-servers",
    text: "Divide a plan’s memory and disk between up to 24 servers running different games or applications, and change the split whenever you need to.",
    picture: {
      src: "/imgs/home/feature-split.webp",
      alt: "Bars showing how one plan’s memory and disk are divided between two servers",
      width: 1240,
      height: 576,
      frame: "16/9",
      position: "0 0",
    },
    inside: ["Add a server", "Move memory", "Move disk"],
  },
];

export const toolFeatures: ListFeature[] = [
  {
    name: "Subdomains",
    icon: "server_link",
    path: page("/network/subdomains"),
    text: "yourname.foxo.my, foxomy.net or server.tax. Java players don’t have to type a port.",
  },
  {
    name: "Web addresses",
    icon: "page_world",
    path: page("/network/subdomains"),
    text: "https for a live map or a website on your server, on your own domain too.",
  },
  {
    name: "Other games",
    icon: "controller",
    path: page("/startup"),
    inside: [
      "Palworld",
      "Rust",
      "Valheim",
      "Terraria",
      "ARK",
      "Factorio",
      "Hytale",
    ],
  },
  {
    name: "Support",
    icon: "comments",
    path: "/account/support",
    text: "Add us on Discord from inside the panel, or open a ticket.",
  },
];

// ============================================
// EVERYTHING ELSE
// ============================================

export const otherFeatures: ListFeature[] = [
  {
    name: "Files",
    icon: "folder",
    path: page("/files"),
    inside: [
      "Search inside files",
      "Edit together",
      "Trash and undo",
      "Rename many at once",
      "Copy to other servers",
      "Open archives",
      "SQLite",
      "What fills the disk",
      "SFTP",
    ],
  },
  {
    name: "Schedules",
    icon: "clock",
    path: page("/schedules"),
    inside: [
      "On a timer",
      "After a crash",
      "On a console line",
      "When memory runs high",
      "Conditions",
      "Calendar",
    ],
  },
  {
    name: "Backups",
    icon: "disk_multiple",
    path: page("/backups"),
    inside: ["Look inside one", "Restore", "Download", "Lock", "Keep rules"],
  },
  {
    name: "Subusers",
    icon: "group",
    path: page("/subusers"),
    inside: ["89 permissions", "Hide files", "Copy permissions"],
  },
  {
    name: "Startup",
    icon: "application_xp_terminal",
    path: page("/startup"),
    inside: ["Java version", "Start command", "Variables"],
  },
  {
    name: "Settings",
    icon: "cog",
    path: page("/settings"),
    inside: ["Auto-start", "Auto-kill", "Time zone", "Reinstall"],
  },
  {
    name: "Activity",
    icon: "report_user",
    path: page("/activity"),
    text: "Who did what, and when.",
  },
  {
    name: "Databases",
    icon: "database",
    path: page("/databases"),
    inside: ["MariaDB/MySQL", "Connection string", "Browse the data"],
  },
  {
    name: "Network",
    icon: "connect",
    path: page("/network"),
    inside: ["Extra ports", "Notes for each port"],
  },
  {
    name: "Your servers",
    icon: "server",
    path: "/",
    inside: ["Groups", "Start several at once", "Live usage"],
  },
  {
    name: "Account",
    icon: "vcard",
    path: "/account",
    inside: [
      "Passkeys",
      "Two-factor login",
      "API keys",
      "SSH keys",
      "Sessions",
      "Hide addresses while streaming",
    ],
  },
  {
    name: "Shortcuts",
    icon: "keyboard",
    path: "/account",
    inside: ["Quick actions", "Change every key", "Saved commands"],
  }
];
