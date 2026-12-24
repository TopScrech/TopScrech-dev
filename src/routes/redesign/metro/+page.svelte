<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, iconUrl, socials } from "$lib/redesign/links";

  // Every line is a framework, every station is an app that uses it
  const lines = [
    { name: "WidgetKit", color: "#e1251b", d: "M200 360H1060" },
    { name: "SwiftData", color: "#0a5eb8", d: "M207 160V360Q207 372 219 372H420" },
    { name: "Kingfisher", color: "#f2b600", d: "M193 160V360" },
    { name: "Charts", color: "#00915a", d: "M420 560V384Q420 372 432 372H640" },
    { name: "LaunchAtLogin", color: "#f07800", d: "M640 348H848Q860 348 860 336V160" },
    { name: "IOKit", color: "#7d3fa8", d: "M860 160H960Q980 160 994 174L1046 226Q1060 240 1060 260V360" },
    { name: "QuickLook", color: "#00a3b4", d: "M640 560H860" },
    { name: "Safari Extension", color: "#8a5a3c", d: "M1030 560H1090" }
  ];

  const stations: Record<string, { x: number; y: number; side: "above" | "below" }> = {
    "CI/CD": { x: 200, y: 160, side: "above" },
    "Bisquit.Host": { x: 200, y: 360, side: "below" },
    "MC Stats": { x: 420, y: 360, side: "above" },
    "Disk Usage Widgets": { x: 640, y: 360, side: "below" },
    "Ram Usage": { x: 860, y: 360, side: "below" },
    "Pro Battery": { x: 1060, y: 360, side: "below" },
    FanControl: { x: 860, y: 160, side: "above" },
    "Device Specs": { x: 420, y: 560, side: "below" },
    "Folder Preview": { x: 640, y: 560, side: "below" },
    DickPic: { x: 860, y: 560, side: "below" },
    "Focus Mode for YouTube": { x: 1060, y: 560, side: "below" }
  };

  let selectedName = $state("MC Stats");
  let line = $state<string | null>(null);
  const selected = $derived(apps.find((a) => a.name === selectedName) ?? apps[0]);
  const linesOf = (tech: string[]) => lines.filter((l) => tech.includes(l.name));
  const onLine = (tech: string[]) => !line || tech.includes(line);
</script>

<svelte:head>
  <title>TopScrech network map</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800;900&display=swap" />
</svelte:head>

<div class="page">
  <header>
    <h1>TopScrech network</h1>
    <p>Apps by Sergei Saliukov, iOS developer. Stations are apps, lines are the frameworks they share</p>
  </header>

  <div class="key" role="group" aria-label="Highlight a line">
    {#each lines as l (l.name)}
      <button type="button" aria-pressed={line === l.name} style="--c: {l.color}" onclick={() => (line = line === l.name ? null : l.name)}>{l.name}</button>
    {/each}
  </div>

  <main>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="scroller" tabindex="0" role="region" aria-label="Map">
      <div class="map">
        <svg viewBox="90 70 1090 590" aria-hidden="true">
          <path class="river" d="M60 470C300 430 420 480 560 460S900 440 980 480S1100 520 1240 450" />
          {#each lines as l (l.name)}
            <path class="line" class:dim={line && line !== l.name} d={l.d} stroke={l.color} />
          {/each}
        </svg>
        {#each apps as app (app.name)}
          {@const s = stations[app.name]}
          {#if s}
            <button
              type="button"
              class="station {s.side}"
              class:hub={linesOf(app.technologies).length > 1}
              class:dim={!onLine(app.technologies)}
              aria-pressed={selectedName === app.name}
              style="left: {((s.x - 90) / 1090) * 100}%; top: {((s.y - 70) / 590) * 100}%"
              onclick={() => (selectedName = app.name)}
            >
              <span class="dot"></span>
              <span class="name">{app.name}</span>
            </button>
          {/if}
        {/each}
      </div>
    </div>

    <section class="board" aria-live="polite">
      {#if iconUrl(selected)}<img src={iconUrl(selected)} alt="" width="72" height="72" />{/if}
      <div>
        <h2>{selected.name}</h2>
        <p>{selected.description}</p>
      </div>
      <div class="change">
        {#each linesOf(selected.technologies) as l (l.name)}
          <span style="--c: {l.color}">{l.name}</span>
        {/each}
        <p>
          {#if selected.technologies.some((t) => !lines.find((l) => l.name === t))}
            Also uses {selected.technologies.filter((t) => !lines.find((l) => l.name === t)).join(", ")}
          {/if}
        </p>
      </div>
      <div class="exits">
        {#each appLinks(selected) as link (link.kind)}
          <a href={link.href} target="_blank" rel="noopener noreferrer">Exit to {link.label}</a>
        {/each}
      </div>
    </section>
  </main>

  <footer>
    <h2>Sergei as a Service</h2>
    <p>Running daily, available for any kind of collaboration</p>
    <ul>
      {#each socials as s (s.label)}
        <li><a href={s.href}>{s.label} <span>{s.handle}</span></a></li>
      {/each}
    </ul>
  </footer>
</div>

<style>
  h1, h2 { font-family: inherit; }
  .page { min-height: 100vh; background: #fff; color: #10206b; font-family: "Overpass", sans-serif; }
  header { padding: 32px clamp(16px, 4vw, 56px) 20px; }
  h1 { font-size: clamp(2.2rem, 5vw, 4rem); font-weight: 900; letter-spacing: -0.035em; line-height: 1; }
  header p { margin-top: 10px; max-width: 60ch; font-size: 1.1rem; }
  .key { display: flex; flex-wrap: wrap; gap: 4px 22px; padding: 0 clamp(16px, 4vw, 56px); }
  .key button { display: flex; align-items: center; gap: 9px; min-height: 40px; font-weight: 600; cursor: pointer; }
  .key button::before { content: ""; width: 30px; height: 9px; background: var(--c); }
  .key button[aria-pressed="true"] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 5px; }
  .scroller { overflow-x: auto; }
  .map { position: relative; min-width: 860px; max-width: 1320px; margin: 0 auto; }
  .map svg { width: 100%; height: auto; }
  path { fill: none; }
  .river { stroke: #d5ecf8; stroke-width: 44; }
  .line { stroke-width: 11; stroke-linecap: round; transition: opacity 0.2s; }
  .line.dim { opacity: 0.12; }
  .station { position: absolute; width: 150px; height: 44px; translate: -50% -50%; cursor: pointer; transition: opacity 0.2s; }
  .station.dim { opacity: 0.25; }
  .dot { position: absolute; left: 50%; top: 50%; width: 22px; height: 22px; translate: -50% -50%; border-radius: 50%; background: #fff; border: 5px solid #10206b; }
  .hub .dot { width: 36px; height: 36px; }
  .station[aria-pressed="true"] .dot { background: #10206b; box-shadow: 0 0 0 4px #fff, 0 0 0 8px #10206b; }
  .name { position: absolute; left: 0; right: 0; font-weight: 800; line-height: 1.1; text-align: center; }
  .above .name { bottom: calc(50% + 28px); }
  .below .name { top: calc(50% + 30px); }
  .station:hover .name { text-decoration: underline; }
  .board { display: grid; grid-template-columns: auto minmax(0, 1.2fr) minmax(0, 1fr) auto; gap: 16px 32px; align-items: center; padding: 26px clamp(16px, 4vw, 56px); background: #10206b; color: #fff; min-height: 140px; }
  .board h2 { font-size: 2rem; font-weight: 900; line-height: 1.1; }
  .board > div:first-child { grid-column: 1 / 3; }
  .change span { display: inline-block; margin: 0 6px 6px 0; padding: 5px 10px 2px; font-weight: 800; background: #fff; color: #10206b; border-left: 12px solid var(--c); }
  .exits { display: grid; gap: 8px; }
  .exits a { padding: 10px 16px 7px; background: #ffd400; color: #10206b; font-weight: 800; }
  .exits a:hover { background: #fff; }
  footer { padding: 48px clamp(16px, 4vw, 56px) 64px; }
  footer h2 { font-size: 1.8rem; font-weight: 900; }
  footer ul { display: flex; flex-wrap: wrap; gap: 8px 36px; margin-top: 18px; }
  footer a { display: inline-block; padding: 8px 0; font-weight: 800; }
  footer a:hover { text-decoration: underline; }
  footer span { font-weight: 400; }
  /* Keeps the details in view while the map is on screen */
  @media (min-width: 801px) { .board { position: sticky; bottom: 0; z-index: 1; } }
  @media (max-width: 800px) {
    .board { grid-template-columns: auto minmax(0, 1fr); }
    .change, .exits { grid-column: 1 / -1; }
  }
</style>
