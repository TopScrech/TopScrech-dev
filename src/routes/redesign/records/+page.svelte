<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  const inks = [
    ["#1f6f78", "#f6e7c8", "#f05a28"],
    ["#f6e7c8", "#7a2e1d", "#e39a1c"],
    ["#ef6a4c", "#fff4dc", "#26304f"],
    ["#26304f", "#9ed0a5", "#f6e7c8"],
    ["#f3c5c0", "#a3213a", "#26304f"],
    ["#a3213a", "#f8d9a0", "#f3c5c0"],
    ["#fff4dc", "#16161a", "#e23a2e"],
    ["#7fb7be", "#1c2b33", "#fff4dc"],
    ["#3d6b3c", "#f1e9b8", "#f39c3d"],
    ["#d9d2ee", "#3f2a73", "#ee6b4d"],
    ["#16161a", "#f3c5c0", "#f8d9a0"]
  ];

  let current = $state(1);
  let dragFrom: number | null = null;
  let dragged = false;
  const app = $derived(apps[current]);
  const go = (i: number) => (current = Math.max(0, Math.min(apps.length - 1, i)));

  const place = (i: number) => {
    const o = i - current;
    const side = Math.sign(o);
    const far = Math.abs(o);
    return `transform: translateX(calc(${side * 46}% + ${o * 13}%)) translateZ(${o ? -170 - far * 12 : 0}px) rotateY(${side * -62}deg); z-index: ${50 - far}; opacity: ${far > 5 ? 0 : 1}; visibility: ${far > 6 ? "hidden" : "visible"}`;
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(current + 1);
    else if (e.key === "ArrowLeft") go(current - 1);
  };
  const drop = (e: PointerEvent) => {
    if (dragFrom === null) return;
    const by = e.clientX - dragFrom;
    dragFrom = null;
    // The click that ends a drag must not reselect the sleeve under the pointer
    dragged = Math.abs(by) > 30;
    if (dragged) go(current - Math.sign(by) * Math.max(1, Math.round(Math.abs(by) / 90)));
  };
</script>

<svelte:window onkeydown={keys} />

<svelte:head>
  <title>TopScrech Records</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500;700;900&family=Libre+Franklin:wght@400;600&display=swap" />
</svelte:head>

<!-- Every sleeve gets its own abstract drawing of what the app does -->
{#snippet art(name: string, a: string, b: string)}
  <svg viewBox="0 0 300 300" aria-hidden="true">
    {#if name === "FanControl"}
      {#each [0, 72, 144, 216, 288] as r, i (r)}<path d="M190 190C190 110 250 80 290 120C320 160 260 200 190 190Z" fill={i % 2 ? b : a} transform="rotate({r} 190 190)" />{/each}<circle cx="190" cy="190" r="20" fill={a} />
    {:else if name === "Bisquit.Host"}
      <circle cx="150" cy="215" r="120" fill={b} />{#each [[110, 170], [175, 150], [215, 205], [140, 235], [90, 235]] as [x, y] (x)}<circle cx={x} cy={y} r="16" fill={a} />{/each}
    {:else if name === "Device Specs"}
      {#each Array(20) as _, i (i)}<rect x={20 + (i % 5) * 54} y={95 + Math.floor(i / 5) * 50} width={i % 3 === 0 ? 46 : 18} height="38" fill={i % 4 === 1 ? b : a} />{/each}
    {:else if name === "MC Stats"}
      {#each [3, 5, 2, 6, 4, 5] as n, x (x)}{#each Array(n) as _, y (y)}<rect x={12 + x * 47} y={258 - y * 33} width="42" height="28" fill={y === n - 1 ? a : b} />{/each}{/each}
    {:else if name === "CI/CD"}
      <path d="M90 200a60 60 0 1 1 60 60M210 200a60 60 0 1 1 -60 -60" fill="none" stroke={a} stroke-width="34" /><circle cx="150" cy="200" r="24" fill={b} />
    {:else if name === "Folder Preview"}
      {#each [0, 1, 2, 3, 4] as i (i)}<path d="M{20 + i * 22} {110 + i * 30}h70l14 16h110v150H{20 + i * 22}Z" fill={i % 2 ? b : a} />{/each}
    {:else if name === "Focus Mode for YouTube"}
      {#each Array(24) as _, i (i)}<circle cx={32 + (i % 6) * 47} cy={130 + Math.floor(i / 6) * 45} r={i === 15 ? 0 : 7} fill={a} />{/each}<path d="M150 185l72 42-72 42Z" fill={b} />
    {:else if name === "Disk Usage Widgets"}
      <circle cx="175" cy="195" r="105" fill={a} /><path d="M175 195V90A105 105 0 1 1 84 247Z" fill={b} />
    {:else if name === "Pro Battery"}
      {#each [0, 1, 2, 3, 4, 5, 6] as i (i)}<rect x={18 + i * 39} y={105 + i * 22} width="30" height={175 - i * 22} fill={i > 4 ? b : a} />{/each}
    {:else if name === "Ram Usage"}
      {#each [150, 240, 90, 200, 270, 130] as w, i (i)}<rect x="0" y={100 + i * 31} width={w} height="22" fill={i === 4 ? b : a} />{/each}
    {:else}
      <circle cx="150" cy="150" r="60" fill={a} /><path d="M40 300C40 215 260 215 260 300Z" fill={a} /><rect x="60" y="128" width="180" height="40" fill={b} />
    {/if}
  </svg>
{/snippet}

<div class="page">
  <header>
    <h1>TopScrech Records</h1>
    <p>Everything Sergei Saliukov has released so far. Flip through the crate</p>
  </header>

  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="crate" onpointerdown={(e) => { dragFrom = e.clientX; dragged = false; }} onpointerup={drop} onpointercancel={() => (dragFrom = null)}>
    {#each apps as a, i (a.name)}
      {@const c = inks[i % inks.length]}
      <button type="button" class="sleeve" class:out={i === current} style={place(i)} onclick={() => { if (!dragged) go(i); dragged = false; }} aria-label={a.name} aria-current={i === current} tabindex={i === current ? 0 : -1}>
        <span class="disc" style="--c: {c[2]}"></span>
        <span class="cover" style="background: {c[0]}; color: {c[1]}">
          {@render art(a.name, c[1], c[2])}
          <b class:long={a.name.length > 14}>{a.name}</b>
        </span>
      </button>
    {/each}
  </div>

  <div class="shelf">
    <button type="button" onclick={() => go(current - 1)} disabled={current === 0}>Previous</button>
    <button type="button" onclick={() => go(current + 1)} disabled={current === apps.length - 1}>Next</button>
  </div>

  <main aria-live="polite">
    <div>
      <h2>{app.name}</h2>
      <p>{app.description}</p>
      <p class="links">{#each appLinks(app) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}</p>
    </div>
    <div>
      <h3>Track list</h3>
      <ol>{#each app.technologies as t (t)}<li>{t}</li>{/each}</ol>
    </div>
  </main>

  <footer>
    <h2>Sergei as a Service</h2>
    <p>Available for sessions, features and any kind of collaboration</p>
    <ul>{#each socials as s (s.label)}<li><a href={s.href}>{s.label}</a></li>{/each}</ul>
  </footer>
</div>

<style>
  h1, h2, h3, b { font-family: "Big Shoulders Display", sans-serif; }
  .page { min-height: 100vh; overflow-x: clip; background: #e2a22c; color: #2b1408; font-family: "Libre Franklin", sans-serif; }
  header { padding: 32px clamp(16px, 4vw, 56px) 0; display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 8px 40px; }
  h1 { font-size: clamp(2.8rem, 7vw, 5.6rem); font-weight: 900; line-height: 0.9; }
  header p { max-width: 32ch; }
  .crate { --s: min(400px, 66vw, 52vh); position: relative; height: calc(var(--s) * 1.42); margin-top: 8px; perspective: 1100px; touch-action: pan-y; user-select: none; background: linear-gradient(transparent 78%, #8a4b1c 78%, #6f3a13); }
  .sleeve { position: absolute; left: calc(50% - var(--s) / 2); bottom: 7%; width: var(--s); height: var(--s); cursor: pointer; transform-style: preserve-3d; transition: transform 0.45s cubic-bezier(0.25, 0.9, 0.35, 1), opacity 0.3s; }
  .sleeve:focus-visible { outline: 4px solid #2b1408; outline-offset: 5px; border-radius: 0; }
  .cover { position: absolute; inset: 0; overflow: hidden; box-shadow: 0 10px 24px rgb(43 20 8 / 0.4); }
  .cover svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .cover b { position: absolute; left: 5%; right: 5%; top: 4%; text-align: left; font-size: calc(var(--s) * 0.18); font-weight: 900; line-height: 0.85; }
  .cover b.long { font-size: calc(var(--s) * 0.135); }
  .disc { position: absolute; inset: 3%; border-radius: 50%; background: radial-gradient(circle, #e2a22c 0 2%, var(--c) 2.4% 17%, transparent 17.4%), repeating-radial-gradient(circle, #17120f 0 2px, #2c2521 2.5px 4px); transition: translate 0.5s 0.15s cubic-bezier(0.25, 0.9, 0.35, 1); }
  .out .disc { translate: 0 -30%; }
  .shelf { display: flex; justify-content: center; gap: 10px; padding: 18px 16px; background: #6f3a13; }
  .shelf button { padding: 11px 26px; background: #f6e7c8; font-weight: 600; cursor: pointer; }
  .shelf button:hover:not(:disabled) { background: #fff; }
  .shelf button:disabled { opacity: 0.4; cursor: default; }
  main { max-width: 1100px; margin: 0 auto; padding: 44px clamp(16px, 4vw, 56px); display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 32px 60px; min-height: 290px; }
  h2 { font-size: clamp(2.6rem, 6vw, 4.6rem); font-weight: 900; line-height: 0.9; }
  main p { margin-top: 12px; font-size: 1.15rem; }
  .links { display: flex; flex-wrap: wrap; gap: 8px; }
  .links a { padding: 10px 18px; background: #2b1408; color: #f6e7c8; font-weight: 600; font-size: 1rem; }
  .links a:hover { background: #a3213a; }
  h3 { font-size: 1.7rem; font-weight: 700; }
  ol { list-style: decimal; padding-left: 1.4em; margin-top: 6px; line-height: 1.75; }
  footer { background: #2b1408; color: #f6e7c8; padding: 48px clamp(16px, 4vw, 56px) 60px; }
  footer p { margin-top: 12px; }
  footer ul { display: flex; flex-wrap: wrap; gap: 6px 28px; margin-top: 16px; }
  footer a { display: inline-block; padding: 7px 0; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
  @media (max-width: 700px) { main { grid-template-columns: minmax(0, 1fr); } }
  @media (prefers-reduced-motion: reduce) { .sleeve, .disc { transition: none; } }
</style>
