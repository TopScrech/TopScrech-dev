<script lang="ts">
  import { onMount } from "svelte";
  import { apps } from "$lib/data/apps";
  import type { App } from "$lib/data/app";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  const flavours = ["#ff4d5e", "#ffc930", "#39b8f0", "#ff8fc4", "#5fcf6b", "#ff8b33", "#9a77ee"];
  const flavour = (app: App) => flavours[apps.indexOf(app) % flavours.length];

  const SIZE = 440;
  const R = 208;
  const B = 34;
  type Ball = { app: App; x: number; y: number; vx: number; vy: number; a: number };
  let balls: Ball[] = [];
  let canvas: HTMLCanvasElement;
  let jolt = () => {};
  let won = $state.raw<App | null>(null);
  let falling = $state.raw<App | null>(null);
  let turns = $state(0);
  let queue: App[] = [];
  let timer: ReturnType<typeof setTimeout>;

  const physics = () => {
    for (const b of balls) {
      b.vy += 0.32;
      b.vx *= 0.992;
      b.vy *= 0.992;
      b.x += b.vx;
      b.y += b.vy;
      b.a += b.vx / B;
    }
    for (let k = 0; k < 6; k++) {
      for (let i = 0; i < balls.length; i++) {
        const p = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const q = balls[j];
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const d = Math.hypot(dx, dy) || 0.01;
          if (d >= B * 2) continue;
          const nx = dx / d;
          const ny = dy / d;
          const push = (B * 2 - d) / 2;
          p.x -= nx * push; p.y -= ny * push;
          q.x += nx * push; q.y += ny * push;
          const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (v < 0) {
            p.vx += v * nx * 0.55; p.vy += v * ny * 0.55;
            q.vx -= v * nx * 0.55; q.vy -= v * ny * 0.55;
          }
        }
        const d = Math.hypot(p.x, p.y);
        if (d > R - B) {
          const nx = p.x / d;
          const ny = p.y / d;
          p.x = nx * (R - B); p.y = ny * (R - B);
          const v = p.vx * nx + p.vy * ny;
          if (v > 0) { p.vx -= 1.3 * v * nx; p.vy -= 1.3 * v * ny; }
        }
      }
    }
  };

  onMount(() => {
    const ctx = canvas.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images = new Map<string, HTMLImageElement>();
    balls = [...apps, ...apps].map((app, i) => ({ app, x: ((i * 67) % 260) - 130, y: -150 + ((i * 41) % 220), vx: 0, vy: 0, a: (i * 1.7) % 1 - 0.5 }));

    const paint = () => {
      ctx.setTransform(2, 0, 0, 2, SIZE, SIZE);
      ctx.clearRect(-SIZE / 2, -SIZE / 2, SIZE, SIZE);
      for (const b of balls) {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.beginPath();
        ctx.arc(0, 0, B, 0, Math.PI * 2);
        ctx.fillStyle = flavour(b.app);
        ctx.fill();
        ctx.save();
        ctx.rotate(b.a);
        const img = images.get(b.app.name);
        if (img?.complete && img.naturalWidth) ctx.drawImage(img, -20, -20, 40, 40);
        else {
          ctx.fillStyle = "#fff";
          ctx.font = "700 26px Cabin, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(initials(b.app), 0, 2);
        }
        ctx.restore();
        ctx.beginPath();
        ctx.ellipse(-12, -19, 10, 5, -0.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgb(255 255 255 / 0.6)";
        ctx.fill();
        ctx.restore();
      }
    };

    let frame = 0;
    let quiet = 0;
    const loop = () => {
      physics();
      paint();
      quiet = balls.every((b) => Math.hypot(b.vx, b.vy) < 0.45) ? quiet + 1 : 0;
      // Rest once the pile settles
      frame = quiet < 40 ? requestAnimationFrame(loop) : 0;
    };
    const settle = () => { for (let i = 0; i < 400; i++) physics(); paint(); };
    jolt = () => {
      for (const b of balls) {
        b.vx += (Math.random() - 0.5) * 9;
        b.vy -= Math.random() * 9;
      }
      quiet = 0;
      if (calm) settle();
      else if (!frame) frame = requestAnimationFrame(loop);
    };
    for (const app of apps) {
      const url = iconUrl(app);
      if (!url) continue;
      const img = new Image();
      img.onload = () => { if (!frame) paint(); };
      img.src = url;
      images.set(app.name, img);
    }
    if (calm) settle();
    else loop();
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  });

  const crank = () => {
    if (falling) return;
    if (!queue.length) queue = [...apps].sort(() => Math.random() - 0.5);
    falling = queue.pop()!;
    won = null;
    turns++;
    const out = balls.filter((b) => b.app === falling).sort((a, b) => b.y - a.y)[0];
    if (out) Object.assign(out, { x: (Math.random() - 0.5) * 120, y: -150, vx: 0, vy: 0 });
    jolt();
    timer = setTimeout(() => { won = falling; falling = null; }, 900);
  };
</script>

<svelte:head>
  <title>TopScrech gumballs</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Yellowtail&family=Cabin:wght@500;700&display=swap" />
</svelte:head>

<div class="page">
  <main>
    <div class="intro">
      <h1>TopScrech</h1>
      <p>Sergei Saliukov makes apps for iPhone, iPad and Mac. Turn the crank and get one</p>
      <div class="prize" aria-live="polite">
        {#if won}
          {#key turns}
            <article style="--c: {flavour(won)}">
              {#if iconUrl(won)}<img src={iconUrl(won)} alt="" width="84" height="84" />{/if}
              <h2>{won.name}</h2>
              <p>{won.description}</p>
              <p class="made">Ingredients: {won.technologies.join(", ")}</p>
              <p class="links">{#each appLinks(won) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}</p>
            </article>
          {/key}
        {:else}
          <p class="empty">{falling ? "Here it comes" : "Your app will land here"}</p>
        {/if}
      </div>
    </div>

    <div class="machine">
      <div class="cap"></div>
      <div class="globe"><canvas bind:this={canvas} width={SIZE * 2} height={SIZE * 2} aria-hidden="true"></canvas></div>
      <div class="neck"></div>
      <div class="body">
        <button type="button" class="crank" onclick={crank} aria-label="Turn the crank" disabled={!!falling}>
          <span style="rotate: {turns * 180}deg"></span>
        </button>
        <p>Free, one turn each</p>
        <div class="chute">{#if falling}<i style="background: {flavour(falling)}"></i>{/if}</div>
      </div>
      <div class="foot"></div>
    </div>
  </main>

  <section class="jar">
    <h2>Or pick your own</h2>
    <ul>
      {#each apps as app (app.name)}
        <li><button type="button" style="--c: {flavour(app)}" onclick={() => { won = app; turns++; scrollTo({ top: 0 }); }}><i></i>{app.name}</button></li>
      {/each}
    </ul>
  </section>

  <footer>
    <h2>Sergei as a Service</h2>
    <p>Available for any kind of collaboration</p>
    <p class="links">{#each socials as s (s.label)}<a href={s.href}>{s.label}</a>{/each}</p>
  </footer>
</div>

<style>
  h1, h2 { font-family: "Yellowtail", cursive; font-weight: 400; }
  .page { min-height: 100vh; overflow-x: clip; background: #a6e6d8; color: #4b1220; font-family: "Cabin", sans-serif; font-weight: 500; font-size: 1.1rem; }
  main { position: relative; max-width: 1180px; margin: 0 auto; padding: 36px 24px 0; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 460px); gap: 32px clamp(24px, 6vw, 90px); align-items: end; }
  h1 { font-size: clamp(4.4rem, 11vw, 9rem); line-height: 1; color: #d3152f; }
  .intro { align-self: center; }
  .intro > p { max-width: 34ch; font-size: 1.3rem; margin-top: 30px; }
  .prize { margin-top: 28px; min-height: 270px; display: grid; }
  .empty { place-self: stretch; display: grid; place-items: center; border: 3px dashed #4b1220; border-radius: 28px; font-size: 1.2rem; }
  article { position: relative; background: #fff; border-radius: 28px; border: 8px solid var(--c); padding: 22px 26px; animation: pop 0.45s cubic-bezier(0.3, 1.6, 0.5, 1); }
  article img { float: right; margin-left: 12px; }
  article h2 { font-size: 2.7rem; line-height: 1.05; }
  article p { margin-top: 6px; }
  .made { font-size: 1rem; }
  @keyframes pop { from { scale: 0.7; opacity: 0; } }
  .links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px !important; }
  .links a { padding: 9px 18px; border-radius: 99px; background: #d3152f; color: #fff; font-weight: 700; }
  .links a:hover { background: #4b1220; }
  .machine { display: grid; justify-items: center; }
  .cap { width: 36%; height: 34px; border-radius: 60px 60px 0 0; background: linear-gradient(90deg, #a80d22, #f0384e 35%, #a80d22); position: relative; }
  .cap::before { content: ""; position: absolute; left: 50%; top: -20px; width: 30px; height: 26px; translate: -50%; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff, #b9c2cb 55%, #7d8892); }
  .globe { position: relative; width: min(100%, 420px); aspect-ratio: 1; border-radius: 50%; background: rgb(255 255 255 / 0.5); border: 6px solid #fff; overflow: hidden; }
  .globe canvas { width: 100%; height: 100%; }
  .globe::after { content: ""; position: absolute; inset: 5% 9%; border-radius: 50%; border-left: 12px solid rgb(255 255 255 / 0.75); rotate: 35deg; pointer-events: none; }
  .neck { position: relative; width: 62%; height: 40px; margin-top: -26px; border-radius: 10px; background: linear-gradient(90deg, #8b96a1, #fff 30%, #a8b2bc 60%, #7d8892); }
  .body { width: 74%; padding: 22px 0 24px; display: grid; justify-items: center; gap: 12px; background: linear-gradient(90deg, #a80d22, #ee3048 30%, #d3152f 65%, #970a1d); clip-path: polygon(8% 0, 92% 0, 100% 100%, 0 100%); }
  .body p { color: #fff; font-weight: 700; }
  .crank { width: 118px; height: 118px; border-radius: 50%; cursor: pointer; background: radial-gradient(circle at 35% 30%, #fff, #c3ccd4 50%, #808b95); display: grid; place-items: center; }
  .crank:hover { filter: brightness(1.08); }
  .crank:focus-visible { outline: 5px solid #ffc930; border-radius: 50%; }
  .crank span { width: 96px; height: 28px; border-radius: 14px; background: linear-gradient(#f6f8fa, #8b96a1); box-shadow: 0 4px 6px rgb(0 0 0 / 0.35); transition: rotate 0.7s cubic-bezier(0.5, 0, 0.3, 1.2); }
  .chute { position: relative; width: 104px; height: 66px; border-radius: 52px 52px 8px 8px; background: #3d0610; border: 6px solid #c3ccd4; overflow: hidden; }
  .chute i { position: absolute; left: 22px; bottom: 0; width: 48px; height: 48px; border-radius: 50%; animation: drop 0.8s 0.1s cubic-bezier(0.5, 0, 0.6, 1.4) backwards; }
  @keyframes drop { from { translate: 0 -90px; } }
  .foot { width: 88%; height: 26px; border-radius: 14px 14px 0 0; background: #970a1d; }
  .jar { background: repeating-conic-gradient(#fff 0 25%, #d3152f 0 50%) 0 0 / 56px 56px; padding: 84px 16px; }
  .jar h2, .jar ul { max-width: 900px; margin: 0 auto; background: #fff; padding: 24px 28px 6px; }
  .jar ul { padding: 8px 28px 28px; display: flex; flex-wrap: wrap; gap: 6px 26px; }
  .jar h2, footer h2 { font-size: 2.8rem; line-height: 1.1; color: #d3152f; }
  .jar button { display: flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 700; cursor: pointer; }
  .jar button:hover { text-decoration: underline; }
  .jar i { width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle at 32% 28%, #fff 0 12%, transparent 14%), var(--c); }
  footer { padding: 56px 24px 72px; text-align: center; }
  footer .links { justify-content: center; }
  @media (max-width: 860px) {
    main { grid-template-columns: minmax(0, 1fr); }
    .intro { display: contents; }
    h1, .intro > p { text-align: center; margin-inline: auto; }
    main { justify-items: center; gap: 20px; }
    .machine { order: 1; width: min(100%, 380px); }
    .prize { order: 2; width: 100%; margin: 0 0 32px; min-height: 240px; }
  }
  @media (prefers-reduced-motion: reduce) { article, .chute i { animation: none; } .crank span { transition: none; } }
</style>
