<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  const step = 360 / apps.length;
  const uses = (tech: string) => apps.filter((a) => a.technologies.includes(tech)).length;

  // One star per framework, joined in order. x runs across the sector, y towards the rim
  const figures: Record<number, number[][]> = {
    2: [[-22, 250], [24, 330]],
    3: [[-42, 240], [6, 345], [46, 262]],
    4: [[-40, 330], [-22, 240], [20, 262], [44, 345]],
    5: [[-48, 320], [-14, 350], [4, 285], [38, 240], [-20, 205]],
    6: [[-52, 345], [-30, 290], [6, 310], [48, 350], [34, 262], [2, 205]]
  };
  const flip = (i: number) => (i % 2 ? -1 : 1);
  const stars = apps.map((app, i) => (figures[app.technologies.length] ?? figures[6]).map(([x, y]) => ({ x: x * flip(i), y: -y })));

  // Faint background stars, spread with the golden angle so server and client agree
  const dust = Array.from({ length: 230 }, (_, i) => {
    const r = 380 * Math.sqrt((i + 0.5) / 230);
    const a = i * 2.39996 + Math.sin(i * 12.9) * 0.5;
    return { x: +(r * Math.cos(a)).toFixed(1), y: +(r * Math.sin(a)).toFixed(1), r: +(0.5 + ((i * 7) % 5) * 0.22).toFixed(2) };
  });

  let angle = $state(0);
  let dragging = $state(false);
  let disc: SVGSVGElement;
  let grip = 0;

  const index = $derived(((Math.round(-angle / step) % apps.length) + apps.length) % apps.length);
  const app = $derived(apps[index]);

  const pointerAngle = (e: PointerEvent) => {
    const r = disc.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const grab = (e: PointerEvent) => {
    dragging = true;
    grip = pointerAngle(e);
    disc.setPointerCapture(e.pointerId);
  };
  const turn = (e: PointerEvent) => {
    if (!dragging) return;
    const now = pointerAngle(e);
    angle += ((now - grip + 540) % 360) - 180;
    grip = now;
  };
  const settle = () => {
    dragging = false;
    angle = Math.round(angle / step) * step;
  };
  const move = (by: number) => (angle = Math.round(angle / step) * step - by * step);
  const goTo = (i: number) => {
    let d = i - index;
    if (d > apps.length / 2) d -= apps.length;
    if (d < -apps.length / 2) d += apps.length;
    move(d);
  };
</script>

<svelte:head>
  <title>TopScrech planisphere</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bellefair&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap" />
</svelte:head>

<div class="page">
  <header>
    <h1>TopScrech</h1>
    <p>The apps of Sergei Saliukov, charted. Each star is a framework, and it shines brighter when more apps use it</p>
  </header>

  <div class="sky">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <svg bind:this={disc} viewBox="-440 -462 880 902" class:dragging onpointerdown={grab} onpointermove={turn} onpointerup={settle} onpointercancel={settle} aria-hidden="true">
      <circle r="438" fill="#cfd6e6" />
      <g class="wheel" style="transform: rotate({angle}deg)">
        <circle r="432" fill="#f7f8fb" />
        <circle r="384" fill="#1b2a7a" />
        {#each [128, 256] as r (r)}<circle {r} class="grid" />{/each}
        <ellipse cx="40" rx="290" ry="250" class="milky" />
        {#each dust as d, i (i)}<circle cx={d.x} cy={d.y} r={d.r} fill="#c9d3ff" />{/each}
        {#each apps as a, i (a.name)}
          <g transform="rotate({i * step})">
            <line y1="-40" y2="-384" class="grid" transform="rotate({step / 2})" />
            <path id="rim-{i}" d="M-115 -392A409 409 0 0 1 115 -392" fill="none" />
            <text class="rim" class:on={i === index}><textPath href="#rim-{i}" startOffset="50%" text-anchor="middle">{a.name}</textPath></text>
            <g class="figure" class:on={i === index}>
              <polyline points={stars[i].map((s) => `${s.x},${s.y}`).join(" ")} />
              {#each a.technologies as tech, t (tech)}
                {@const s = stars[i][t]}
                {#if s}
                  <circle cx={s.x} cy={s.y} r={3.5 + uses(tech) * 1.5} />
                  <text x={s.x} y={s.y + 24} text-anchor="middle">{tech}</text>
                {/if}
              {/each}
            </g>
          </g>
        {/each}
        <circle r="7" fill="#f7f8fb" />
      </g>
      <path d="M0 -422L-14 -460H14Z" fill="#e2483d" />
    </svg>
  </div>

  <main>
    <div aria-live="polite" class="reading">
      <h2>{app.name}</h2>
      <p>{app.description}</p>
      <ul class="links">
        {#each appLinks(app) as link (link.kind)}<li><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a></li>{/each}
      </ul>
    </div>
    <div class="turn">
      <button type="button" onclick={() => move(-1)}>Turn back</button>
      <button type="button" onclick={() => move(1)}>Turn forward</button>
      <span>or drag the disc</span>
    </div>
    <ul class="index">
      {#each apps as a, i (a.name)}<li><button type="button" aria-current={i === index} onclick={() => goTo(i)}>{a.name}</button></li>{/each}
    </ul>
    <footer>
      <h3>Sergei as a Service</h3>
      <p>Available for any kind of collaboration</p>
      <ul>{#each socials as s (s.label)}<li><a href={s.href}>{s.label}</a></li>{/each}</ul>
    </footer>
  </main>
</div>

<style>
  h1, h2, h3 { font-family: "Bellefair", serif; font-weight: 400; }
  .page { min-height: 100vh; overflow-x: clip; display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: clamp(28px, 5vw, 90px); padding: clamp(20px, 4vw, 56px); background: #dfe4ef; color: #18225c; font-family: "Alegreya Sans", sans-serif; font-size: 1.2rem; line-height: 1.4; }
  .sky { grid-column: 1; grid-row: 1 / 3; align-self: center; }
  .sky svg { width: 100%; max-height: 92vh; cursor: grab; touch-action: pan-y; user-select: none; filter: drop-shadow(0 18px 22px rgb(24 34 92 / 0.28)); }
  .sky svg.dragging { cursor: grabbing; }
  .wheel { transition: transform 0.8s cubic-bezier(0.3, 0.9, 0.3, 1); }
  .dragging .wheel { transition: none; }
  .grid { fill: none; stroke: #5567c4; stroke-width: 0.8; }
  .milky { fill: #3447a6; opacity: 0.4; }
  .rim { font-size: 19px; fill: #18225c; }
  .rim.on { font-weight: 700; fill: #c4291f; }
  .figure polyline { fill: none; stroke: #8c9be8; stroke-width: 1.2; }
  .figure circle { fill: #fff; }
  .figure text { font-size: 19px; font-style: italic; fill: #fff; opacity: 0; transition: opacity 0.4s; }
  .figure.on text { opacity: 1; }
  .figure.on polyline { stroke: #ffe28a; stroke-width: 2; }
  .figure.on circle { fill: #ffe28a; }
  header, main { grid-column: 2; }
  h1 { font-size: clamp(3.6rem, 7vw, 6.4rem); line-height: 0.9; }
  header p { margin-top: 16px; max-width: 40ch; text-wrap: pretty; }
  main { margin-top: 36px; }
  .reading { min-height: 190px; padding-top: 22px; border-top: 2px solid #18225c; }
  h2 { font-size: clamp(2.2rem, 3.6vw, 3.2rem); line-height: 1; }
  .reading p { margin-top: 10px; }
  .links, footer ul { display: flex; flex-wrap: wrap; gap: 4px 22px; margin-top: 10px; }
  .links a, footer a { display: inline-block; padding: 6px 0; font-weight: 700; color: #c4291f; text-decoration: underline; text-underline-offset: 4px; }
  .turn { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 14px 0 22px; }
  .turn button { padding: 9px 18px; border-radius: 99px; background: #18225c; color: #fff; font-weight: 500; cursor: pointer; }
  .turn button:hover { background: #3447a6; }
  .index { columns: 2; }
  .index button { padding: 5px 0; text-align: left; cursor: pointer; }
  .index button:hover { text-decoration: underline; }
  .index button[aria-current="true"] { font-weight: 700; color: #c4291f; }
  footer { margin-top: 32px; }
  h3 { font-size: 1.9rem; }
  @media (max-width: 900px) {
    .page { display: block; }
    .sky { width: 150%; margin: 24px -25% 0; }
    main { margin-top: 24px; }
  }
  @media (prefers-reduced-motion: reduce) { .wheel, .figure text { transition: none; } }
</style>
