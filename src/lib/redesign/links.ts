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

export const redesigns = [
  { slug: "terminal", name: "Terminal", blurb: "Dark CLI session, monospace, phosphor green" },
  { slug: "editorial", name: "Editorial", blurb: "Magazine index, big serif, warm paper" },
  { slug: "glass", name: "Glass", blurb: "Apple-style app shelf, soft gradients, icon-first" },
  { slug: "swiss", name: "Swiss", blurb: "Strict grid, black & white, one red accent" },
  { slug: "retro", name: "Retro Mac", blurb: "System 7 desktop with draggable-looking windows" }
];
