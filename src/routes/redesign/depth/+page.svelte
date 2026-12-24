<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  const zones = [
    { title: "Surface", note: "Floating in the browser", names: ["Focus Mode for YouTube"] },
    { title: "Sunlit water", note: "Apps that talk to servers", names: ["Bisquit.Host", "MC Stats", "CI/CD"] },
    { title: "Twilight", note: "Hooked into the system", names: ["Folder Preview", "DickPic", "Disk Usage Widgets", "Ram Usage"] },
    { title: "Midnight", note: "Listening to the sensors", names: ["Device Specs"] },
    { title: "The trench", note: "Touching the hardware itself", names: ["Pro Battery", "FanControl"] }
  ];
  const known = new Set(zones.flatMap((z) => z.names));
  // Apps added to the data later surface in the sunlit zone
  const dive = zones.map((z, i) => ({
    ...z,
    apps: [...z.names.flatMap((n) => apps.filter((a) => a.name === n)), ...(i === 1 ? apps.filter((a) => !known.has(a.name)) : [])]
  }));
  const order = dive.flatMap((z) => z.apps.map((a) => a.name));

  let page: HTMLDivElement;
  let facingLeft = $state(false);
  let lamp = $state(0);

  const steer = () => {
    const middle = innerHeight / 2;
    let best = Infinity;
    page.querySelectorAll<HTMLElement>("article").forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - middle);
      if (d < best) {
        best = d;
        facingLeft = i % 2 === 0;
      }
    });
    lamp = Math.min(1, Math.max(0, (scrollY / (page.scrollHeight - innerHeight) - 0.3) * 2.5));
  };
  $effect(() => steer());
</script>

<svelte:window onscroll={steer} onresize={steer} />

<svelte:head>
  <title>Dive with TopScrech</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;700;800&display=swap" />
</svelte:head>

{#snippet fish(x: number, y: number, s: number, flip = false)}
  <svg class="fish" aria-hidden="true" viewBox="0 0 60 30" style="left: {x}%; top: {y}%; width: {s}px; scale: {flip ? -1 : 1} 1">
    <path d="M2 15C14 0 34 0 46 13L58 4V26L46 17C34 30 14 30 2 15Z" />
  </svg>
{/snippet}

<div class="page" bind:this={page}>
  <header>
    <h1>TopScrech</h1>
    <p>Sergei Saliukov makes apps for Apple devices. Scroll down: the deeper you go, the closer they get to the metal</p>
    <svg class="waves" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 30Q50 0 100 30T200 30T300 30T400 30T500 30T600 30T700 30T800 30T900 30T1000 30T1100 30T1200 30V60H0Z" />
    </svg>
  </header>

  <main>
    <div class="shaft" aria-hidden="true">
      <div class="sub" class:flip={facingLeft} style="--lamp: {lamp}">
        <i class="beam"></i>
        <svg viewBox="0 0 150 96">
          <path d="M62 22V6H86" fill="none" stroke="#c43a2b" stroke-width="7" />
          <path d="M20 58L2 40V80Z" fill="#c43a2b" />
          <rect x="52" y="18" width="36" height="22" rx="6" fill="#e9b400" />
          <rect x="14" y="32" width="128" height="54" rx="27" fill="#ffd21f" />
          <path d="M16 64H140A27 27 0 0 1 115 86H41A27 27 0 0 1 16 64Z" fill="#e9b400" />
          {#each [48, 80, 112] as cx (cx)}<circle {cx} cy="54" r="11" fill="#bfeaf5" stroke="#c43a2b" stroke-width="5" />{/each}
        </svg>
      </div>
    </div>
    {@render fish(12, 14, 60)}{@render fish(17, 15.2, 40)}{@render fish(9, 16, 46)}
    {@render fish(80, 35, 90, true)}{@render fish(10, 52, 130)}{@render fish(84, 70, 180, true)}

    {#each dive as zone (zone.title)}
      <section>
        <h2>{zone.title}</h2>
        <p class="note">{zone.note}</p>
        {#each zone.apps as app (app.name)}
          <article class:leftside={order.indexOf(app.name) % 2 === 0}>
            <div class="bubble">
              {#if iconUrl(app)}<img src={iconUrl(app)} alt="" width="104" height="104" loading="lazy" />{:else}<b aria-hidden="true">{initials(app)}</b>{/if}
            </div>
            <h3>{app.name}</h3>
            <p>{app.description}</p>
            <p class="tech">{app.technologies.join(", ")}</p>
            <p class="go">
              {#each appLinks(app) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}
            </p>
          </article>
        {/each}
      </section>
    {/each}
  </main>

  <footer>
    <h2>You found Sergei as a Service</h2>
    <p>Available for any kind of collaboration, at any depth</p>
    <ul>{#each socials as s (s.label)}<li><a href={s.href}>{s.label}</a></li>{/each}</ul>
  </footer>
</div>

<style>
  h1, h2, h3 { font-family: inherit; }
  .page { overflow-x: clip; font-family: "Jost", sans-serif; font-size: 1.15rem; color: #fff; background: #020a1c; }
  header { position: relative; background: #f7c6b4; color: #14405c; padding: clamp(40px, 9vh, 100px) 20px 110px; text-align: center; }
  h1 { font-size: clamp(3.6rem, 14vw, 12rem); font-weight: 800; line-height: 0.85; letter-spacing: -0.045em; color: #c43a2b; }
  header p { max-width: 44ch; margin: 28px auto 0; font-weight: 500; }
  .waves { position: absolute; left: 0; bottom: -1px; width: 100%; height: 50px; fill: #2596ae; }
  main { position: relative; background: linear-gradient(#2596ae, #17789c 12%, #0f5583 32%, #0a3264 52%, #061b42 72%, #020a1c 92%); padding-bottom: 120px; }
  .shaft { position: absolute; inset: 60px 0 160px; pointer-events: none; }
  .sub { position: sticky; top: calc(50vh - 48px); width: 150px; margin: 0 auto; transition: scale 0.5s ease-in-out; }
  .sub.flip { scale: -1 1; }
  .sub svg { position: relative; }
  .beam { position: absolute; left: 130px; top: -150px; width: min(560px, 44vw); height: 420px; opacity: var(--lamp); background: linear-gradient(90deg, rgb(255 238 160 / 0.42), transparent); clip-path: polygon(0 47%, 100% 0, 100% 100%, 0 55%); }
  .fish { position: absolute; fill: #041733; opacity: 0.28; }
  section { position: relative; max-width: 1180px; margin: 0 auto; padding: 110px 24px 0; }
  section > h2 { font-size: clamp(2.4rem, 5vw, 4.2rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1; color: #ffd21f; }
  .note { margin-top: 6px; font-weight: 500; }
  article { position: relative; width: 38%; margin: 90px 0 0 auto; }
  article.leftside { margin-left: 0; text-align: right; }
  .bubble { display: inline-grid; place-items: center; width: 168px; height: 168px; border-radius: 50%; border: 3px solid rgb(255 255 255 / 0.65); background: radial-gradient(circle at 30% 25%, rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.08) 40%); }
  .bubble b { font-size: 3.6rem; font-weight: 800; color: #ffd21f; }
  h3 { margin-top: 14px; font-size: clamp(1.8rem, 3.4vw, 2.7rem); font-weight: 800; line-height: 1; letter-spacing: -0.02em; }
  article p { margin-top: 8px; }
  .tech { font-size: 1rem; color: #cfe9f3; }
  .go a { display: inline-block; margin: 6px 6px 0 0; padding: 7px 16px; border-radius: 99px; background: #ffd21f; color: #14284a; font-weight: 700; }
  .leftside .go a { margin: 6px 0 0 6px; }
  .go a:hover, footer a:hover { background: #fff; }
  footer { position: relative; padding: 60px 24px 80px; text-align: center; background: #6e5236; }
  footer::before { content: ""; position: absolute; inset: -46px 0 auto; height: 48px; background: #6e5236; clip-path: polygon(0 60%, 9% 30%, 20% 65%, 33% 10%, 46% 55%, 60% 25%, 72% 70%, 85% 15%, 100% 50%, 100% 100%, 0 100%); }
  footer h2 { font-size: clamp(2rem, 5vw, 3.6rem); font-weight: 800; line-height: 1; letter-spacing: -0.03em; }
  footer p { margin-top: 12px; }
  footer ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 24px; }
  footer a { display: block; padding: 9px 20px; border-radius: 99px; background: #ffd21f; color: #14284a; font-weight: 700; }
  @media (max-width: 720px) {
    .sub { width: 66px; margin: 0 0 0 10px; top: 46vh; }
    .sub.flip { scale: 1 1; }
    .beam { left: 58px; top: -100px; height: 260px; width: 76vw; }
    section { padding: 90px 20px 0 92px; }
    article, article.leftside { width: auto; text-align: left; margin-top: 64px; }
    .leftside .go a { margin: 6px 6px 0 0; }
    .bubble { width: 130px; height: 130px; }
    .bubble img { width: 80px; height: 80px; }
  }
  @media (prefers-reduced-motion: reduce) { .sub { transition: none; } }
</style>
