<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  const pairs = [
    ["#ff4b1f", "#ffd9ec"],
    ["#ffd9ec", "#b3001b"],
    ["#0038ff", "#b8f5c8"],
    ["#b8f5c8", "#0a4d2c"],
    ["#ffc400", "#5a00c8"],
    ["#5a00c8", "#ffb08a"],
    ["#ffb08a", "#7a0f3c"],
    ["#00a86b", "#fff6b0"],
    ["#fff6b0", "#e6007e"],
    ["#e6007e", "#c9e6ff"],
    ["#c9e6ff", "#0038ff"]
  ];

  // Scales a word until it spans the band, whatever its length
  const fit = (el: HTMLElement) => {
    const size = () => {
      const now = parseFloat(getComputedStyle(el).fontSize);
      const room = el.parentElement!.clientWidth - 2 * parseFloat(getComputedStyle(el.parentElement!).paddingLeft);
      el.style.fontSize = `${(now * room) / el.scrollWidth}px`;
    };
    // Fitting changes the band's height, so only a new width counts
    let width = 0;
    const watcher = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      requestAnimationFrame(size);
    });
    watcher.observe(el.parentElement!);
    document.fonts.ready.then(size);
    return { destroy: () => watcher.disconnect() };
  };

  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const letters = (e: PointerEvent) => [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>(".word i")];
  const press = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || still()) return;
    for (const letter of letters(e)) {
      const r = letter.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - e.clientX) / innerWidth;
      letter.style.transform = `scaleY(${Math.max(0.22, 1 - d * 1.7).toFixed(3)})`;
    }
  };
  const release = (e: PointerEvent) => letters(e).forEach((l) => (l.style.transform = ""));
</script>

<svelte:head>
  <title>TOPSCRECH</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..900&display=swap" />
</svelte:head>

{#snippet word(text: string)}
  <span class="word" use:fit style="font-size: {(130 / text.length).toFixed(1)}vw" aria-hidden="true">{#each text as letter, i (i)}<i>{letter === " " ? "\u00a0" : letter}</i>{/each}</span>
{/snippet}

<div class="page">
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <header class="band" style="--bg: #b3001b; --ink: #ffc400" onpointermove={press} onpointerleave={release}>
    <h1 aria-label="TopScrech">{@render word("TopScrech")}</h1>
    <p>Sergei Saliukov, iOS developer. {apps.length} apps, press a name to open it</p>
  </header>

  <main>
    {#each apps as app, i (app.name)}
      <details name="app" style="--bg: {pairs[i % pairs.length][0]}; --ink: {pairs[i % pairs.length][1]}">
        <summary class="band" aria-label={app.name} onpointermove={press} onpointerleave={release}>{@render word(app.name)}</summary>
        <div class="more">
          <p class="what">{app.description}</p>
          <p>{app.technologies.join(", ")}</p>
          <p class="links">
            {#each appLinks(app) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}
          </p>
        </div>
      </details>
    {/each}
  </main>

  <footer class="band" style="--bg: #111; --ink: #fff" onpointermove={press} onpointerleave={release}>
    <h2 aria-label="Sergei as a Service">{@render word("Sergei as a Service")}</h2>
    <p>Available for any kind of collaboration</p>
    <p class="links">{#each socials as s (s.label)}<a href={s.href}>{s.label}</a>{/each}</p>
  </footer>
</div>

<style>
  h1, h2 { font-family: inherit; }
  .page { overflow-x: clip; font-family: "Anybody", sans-serif; font-variation-settings: "wdth" 100; font-weight: 600; }
  .band { padding: clamp(10px, 1.6vw, 24px) clamp(12px, 1.6vw, 26px); }
  header, footer, details { background: var(--bg); color: var(--ink); }
  .word { display: inline-block; white-space: nowrap; font-weight: 900; line-height: 0.86; letter-spacing: -0.02em; vertical-align: top; }
  h1, h2 { padding: 0; }
  i { display: inline-block; font-style: normal; transform-origin: 50% 84%; transition: transform 0.18s ease-out; }
  summary { list-style: none; cursor: pointer; overflow: hidden; }
  summary::-webkit-details-marker { display: none; }
  summary:focus-visible { outline: 6px solid var(--ink); outline-offset: -10px; border-radius: 0; }
  header p, footer p { font-size: clamp(1.1rem, 2vw, 1.7rem); margin-top: 14px; }
  .more { display: grid; grid-template-columns: 2fr 1.2fr auto; gap: 20px 48px; align-items: end; padding: 8px clamp(12px, 1.6vw, 26px) 36px; font-size: 1.15rem; }
  .what { font-size: clamp(1.6rem, 3.4vw, 3.2rem); line-height: 1.05; font-weight: 700; max-width: 22ch; }
  .links { display: flex; flex-wrap: wrap; gap: 8px; }
  .links a { padding: 11px 20px; background: var(--ink); color: var(--bg); font-weight: 800; }
  .links a:hover { background: transparent; color: var(--ink); box-shadow: inset 0 0 0 3px var(--ink); }
  footer { padding-bottom: 60px; }
  @media (max-width: 760px) { .more { grid-template-columns: minmax(0, 1fr); } }
  @media (prefers-reduced-motion: reduce) { i { transition: none; } }
</style>
