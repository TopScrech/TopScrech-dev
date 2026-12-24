<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  const U = 38;
  const FLOOR = 27;
  const pt = (x: number, y: number, z = 0) => `${((x - y) * U).toFixed(1)},${(((x + y) * U) / 2 - z).toFixed(1)}`;
  const top = (x0: number, y0: number, x1: number, y1: number, z: number) => [pt(x0, y0, z), pt(x1, y0, z), pt(x1, y1, z), pt(x0, y1, z)].join(" ");
  // The two walls facing the viewer
  const left = (x0: number, x1: number, y: number, z0: number, z1: number) => [pt(x0, y, z0), pt(x1, y, z0), pt(x1, y, z1), pt(x0, y, z1)].join(" ");
  const right = (x: number, y0: number, y1: number, z0: number, z1: number) => [pt(x, y0, z0), pt(x, y1, z0), pt(x, y1, z1), pt(x, y0, z1)].join(" ");

  const paints = [
    ["#ff8a7a", "#e4604f", "#c4483a"],
    ["#ffd35c", "#eeb02c", "#cd8f17"],
    ["#a9b8ff", "#7d8ff0", "#5d6dd0"],
    ["#fff3df", "#ecd6b4", "#cfb48c"],
    ["#ffb0d0", "#ec82ad", "#cc6190"]
  ];

  const plots = Array.from({ length: 12 }, (_, i) => ({ x: (i % 4) * 3 + 0.5, y: Math.floor(i / 4) * 3 + 0.5 })).sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - b.x);
  // Tall buildings go to the back so nothing hides behind them
  const town = [...apps]
    .sort((a, b) => b.technologies.length - a.technologies.length)
    .map((app, i) => ({ app, ...plots[i], paint: paints[(i * 2) % 5], h: app.technologies.length * FLOOR }));
  const park = plots[11];
  const trees = [[0.2, 0.3], [1.5, 0.2], [0.4, 1.6], [1.6, 1.5]];

  let current = $state(town[0].app.name);
  const chosen = $derived(town.find((t) => t.app.name === current) ?? town[0]);
</script>

<svelte:head>
  <title>TopScrech town</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;800&display=swap" />
</svelte:head>

<div class="page">
  <header>
    <h1>TopScrech</h1>
    <p>A small town of apps built by Sergei Saliukov, one floor for every framework inside</p>
  </header>

  <svg class="island" viewBox="-400 -190 890 680" role="group" aria-label="Town map">
    <polygon points={top(-1.1, -1.1, 12.9, 9.9, -34)} fill="#57d0c6" />
    <polygon points={left(-0.5, 12.3, 9.3, -30, 0)} fill="#d9a961" />
    <polygon points={right(12.3, -0.5, 9.3, -30, 0)} fill="#bd8a45" />
    <polygon points={top(-0.5, -0.5, 12.3, 9.3, 0)} fill="#f7dfa0" />
    <polygon points={top(-0.1, -0.1, 11.9, 8.9, 0)} fill="#6f7a8c" />
    {#each plots as p, i (i)}
      <polygon points={top(p.x - 0.25, p.y - 0.25, p.x + 2.2, p.y + 2.2, 0)} fill={i === 11 ? "#7fcf5f" : "#a6dd77"} />
    {/each}
    {#each town as t (t.app.name)}
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <g class="building" class:on={current === t.app.name} role="button" tabindex="-1" aria-label={t.app.name} onclick={() => (current = t.app.name)}>
        <polygon class="plot" points={top(t.x - 0.25, t.y - 0.25, t.x + 2.2, t.y + 2.2, 0)} />
        <g class="rise">
          <polygon points={left(t.x, t.x + 1.9, t.y + 1.9, 0, t.h)} fill={t.paint[1]} />
          <polygon points={right(t.x + 1.9, t.y, t.y + 1.9, 0, t.h)} fill={t.paint[2]} />
          {#each t.app.technologies as tech, f (tech)}
            {#each [0.25, 0.8, 1.35] as w (w)}
              <polygon class="pane" points={left(t.x + w, t.x + w + 0.32, t.y + 1.9, f * FLOOR + 7, f * FLOOR + 20)} />
              <polygon class="pane" points={right(t.x + 1.9, t.y + w, t.y + w + 0.32, f * FLOOR + 7, f * FLOOR + 20)} />
            {/each}
          {/each}
          <polygon points={top(t.x, t.y, t.x + 1.9, t.y + 1.9, t.h)} fill={t.paint[0]} />
          <g transform="matrix({U} {U / 2} {-U} {U / 2} {(t.x - t.y) * U} {((t.x + t.y) * U) / 2 - t.h})">
            {#if iconUrl(t.app)}
              <image href={iconUrl(t.app)} x="0.25" y="0.25" width="1.4" height="1.4" />
            {:else}
              <text x="0.95" y="1.28" font-size="0.95" text-anchor="middle" fill="#2c2340">{initials(t.app)}</text>
            {/if}
          </g>
        </g>
      </g>
    {/each}
    <polygon points={top(park.x + 0.6, park.y + 0.6, park.x + 1.4, park.y + 1.4, 0)} fill="#57d0c6" />
    {#each trees as [dx, dy], i (i)}
      {@const [cx, cy] = pt(park.x + dx, park.y + dy).split(",").map(Number)}
      <rect x={cx - 2} y={cy - 12} width="4" height="12" fill="#8a5a3a" />
      <circle {cx} cy={cy - 20} r="12" fill="#3f9d4d" />
      <circle cx={cx - 3} cy={cy - 24} r="6" fill="#63bd62" />
    {/each}
  </svg>

  <main>
    <section class="sign" aria-live="polite">
      <h2>{chosen.app.name}</h2>
      <p>{chosen.app.description}</p>
      <ol style="--p: {chosen.paint[1]}">
        {#each [...chosen.app.technologies].reverse() as tech (tech)}
          <li>{tech}</li>
        {/each}
      </ol>
      <div class="doors">
        {#each appLinks(chosen.app) as link (link.kind)}
          <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        {/each}
      </div>
    </section>

    <nav aria-label="Town directory">
      <h2>Who lives here</h2>
      <ul>
        {#each town as t (t.app.name)}
          <li><button type="button" aria-pressed={current === t.app.name} style="--p: {t.paint[1]}" onclick={() => (current = t.app.name)}>{t.app.name}</button></li>
        {/each}
      </ul>
    </nav>

    <section class="hall">
      <h2>Sergei as a Service</h2>
      <p>There is always room for another building. Available for any kind of collaboration</p>
      <ul>
        {#each socials as s (s.label)}<li><a href={s.href}>{s.label}</a></li>{/each}
      </ul>
    </section>
  </main>
</div>

<style>
  h1, h2 { font-family: "Lilita One", sans-serif; font-weight: 400; }
  .page { min-height: 100vh; overflow-x: clip; background: #35bdb4; color: #2c2340; font-family: "Nunito", sans-serif; font-weight: 600; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 350px); grid-template-rows: auto 1fr; gap: 0 24px; padding: clamp(16px, 3vw, 44px); }
  header { grid-column: 1; }
  h1 { font-size: clamp(3.4rem, 9vw, 7.5rem); line-height: 0.9; color: #fff; text-shadow: 0 6px 0 #1d837d; }
  header p { max-width: 38ch; margin-top: 16px; font-size: 1.15rem; font-weight: 800; }
  .island { grid-column: 1; width: 100%; height: auto; align-self: start; margin-top: -30px; }
  .building { cursor: pointer; outline: none; }
  .building text { font-family: "Lilita One", sans-serif; }
  .plot { fill: transparent; }
  .on .plot { fill: #fff; }
  .rise { transition: transform 0.25s cubic-bezier(0.3, 1.6, 0.6, 1); }
  .building:hover .rise { transform: translateY(-6px); }
  .pane { fill: #33456e; }
  .on .pane { fill: #fff2a3; }
  main { grid-column: 2; grid-row: 1 / 3; display: grid; gap: 28px; align-content: start; }
  .sign { background: #fff; border-radius: 22px; padding: 24px; box-shadow: 0 8px 0 #1d837d; min-height: 390px; display: flex; flex-direction: column; }
  .sign h2 { font-size: 2.1rem; line-height: 1; }
  .sign p { margin: 10px 0 16px; }
  ol { margin-top: auto; border: 4px solid #2c2340; border-bottom-width: 10px; }
  ol li { padding: 5px 12px; background: var(--p); font-weight: 800; }
  ol li + li { border-top: 4px solid #2c2340; }
  .doors { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
  .doors a { padding: 10px 16px; background: #2c2340; color: #fff; border-radius: 12px; font-weight: 800; }
  .doors a:hover { background: #51427a; }
  nav h2, .hall h2 { font-size: 1.5rem; }
  nav ul { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  nav button { padding: 8px 13px; border-radius: 10px; background: #8be0d8; font-weight: 800; cursor: pointer; }
  nav button:hover { background: #fff; }
  nav button[aria-pressed="true"] { background: #2c2340; color: #fff; }
  .hall ul { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-top: 8px; }
  .hall a { display: inline-block; padding: 6px 0; font-weight: 800; text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 4px; }
  @media (max-width: 960px) {
    .page { display: block; }
    .island { width: calc(100% + 32px); max-width: none; margin: 0 -16px 12px; }
  }
  @media (prefers-reduced-motion: reduce) { .rise { transition: none; } }
</style>
