import type { App } from "$lib/data/app";

const availableIcons = new Set([
  "bisquit-host",
  "ci-cd",
  "device-specs",
  "dickpic",
  "disk-usage",
  "mc-stats",
  "pro-battery",
  "ram-usage"
]);

export const iconUrl = (app: App) =>
  availableIcons.has(app.iconName) ? `/icons/${app.iconName}.webp` : undefined;

export const initials = (app: App) =>
  app.name
    .split(/[\s./]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export type AppLink = { kind: "web" | "github" | "appStore"; label: string; href: string };

export const appLinks = (app: App): AppLink[] => {
  const links: AppLink[] = [];

  if (app.downloads.appStore) {
    links.push({ kind: "appStore", label: "App Store", href: `https://apps.apple.com/app/id${app.downloads.appStore}` });
  }

  if (app.downloads.github) {
    links.push({ kind: "github", label: "GitHub", href: `https://github.com/${app.downloads.github}` });
  }

  if (app.downloads.web) {
    links.push({ kind: "web", label: "Website", href: app.downloads.web });
  }

  return links;
};

export const socials = [
  { label: "Telegram", handle: "@TopScrech", href: "https://t.me/TopScrech" },
  { label: "GitHub", handle: "TopScrech", href: "https://github.com/TopScrech" },
  { label: "LinkedIn", handle: "in/topscrech", href: "https://www.linkedin.com/in/topscrech" },
  { label: "Email", handle: "topscrech@icloud.com", href: "mailto:topscrech@icloud.com" }
];

export type Redesign = { slug: string; name: string; blurb: string };

export const redesigns: (Redesign & { variants: Redesign[] })[] = [
  {
    slug: "retro",
    name: "Retro Mac",
    blurb: "System 7 desktop with draggable-looking windows",
    variants: [
      { slug: "color", name: "Colour", blurb: "The same desktop with System 7.5 colour windows" }
    ]
  },
  {
    slug: "stickers",
    name: "Stickers",
    blurb: "App icons slapped on a laptop lid, tap for details",
    variants: []
  },
  {
    slug: "parcel",
    name: "Parcel",
    blurb: "Shipping labels with App Store ID barcodes",
    variants: []
  },
  {
    slug: "metro",
    name: "Metro",
    blurb: "Transit map where lines are shared frameworks",
    variants: []
  },
  {
    slug: "town",
    name: "Town",
    blurb: "Isometric island, one floor per framework",
    variants: []
  },
  {
    slug: "depth",
    name: "Depth",
    blurb: "A submarine dive from the browser to the hardware",
    variants: []
  },
  {
    slug: "planisphere",
    name: "Planisphere",
    blurb: "Star disc you turn, every star is a framework",
    variants: []
  },
  {
    slug: "loud",
    name: "Loud",
    blurb: "Nothing but giant names that squash under the pointer",
    variants: []
  },
  {
    slug: "jumper",
    name: "Jumper",
    blurb: "Everything knitted, icons included",
    variants: []
  },
  {
    slug: "gumball",
    name: "Gumball",
    blurb: "Turn the crank, get an app",
    variants: []
  },
  {
    slug: "records",
    name: "Records",
    blurb: "A crate of LPs with a drawn sleeve for each app",
    variants: []
  },
  {
    slug: "chat",
    name: "Chat",
    blurb: "A conversation instead of a page",
    variants: []
  }
];
