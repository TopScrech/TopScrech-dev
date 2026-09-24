<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  const hues = [24, 150, 210, 280, 340, 45, 190];

  const categories = ["All", ...new Set(apps.map((app) => app.category))];
  let active = $state("All");
  const visible = $derived(active === "All" ? apps : apps.filter((app) => app.category === active));

  const primaryLink = (app: (typeof apps)[number]) => appLinks(app)[0];
</script>

<svelte:head>
  <title>TopScrech · Apps</title>
</svelte:head>

<div class="glass-page">
  <div class="blob b1"></div>
  <div class="blob b2"></div>
  <div class="blob b3"></div>

  <div class="wrap">
    <header class="hero panel">
      <img src="/sergei.webp" alt="Sergei Saliukov" class="avatar" />
      <div class="hero-text">
        <p class="eyebrow">Sergei Saliukov</p>
        <h1>TopScrech</h1>
        <p class="sub">iOS developer building open-source apps, libraries &amp; more</p>
      </div>
      <nav class="socials">
        {#each socials.slice(0, 3) as social (social.label)}
          <a href={social.href} target="_blank" rel="noopener noreferrer" class="pill">{social.label}</a>
        {/each}
      </nav>
    </header>

    <section class="saas panel">
      <div>
        <p class="eyebrow">Now booking</p>
        <h2>Sergei as a Service</h2>
        <p class="sub">Available for any type of collaboration — apps, extensions, widgets, consulting</p>
      </div>
      <a href="mailto:topscrech@icloud.com" class="cta">Get in touch</a>
    </section>

    <div class="filters" role="tablist" aria-label="Filter apps by category">
      {#each categories as category (category)}
        <button
          role="tab"
          aria-selected={active === category}
          class:selected={active === category}
          onclick={() => (active = category)}
        >
          {category}
        </button>
      {/each}
    </div>

    <section class="shelf">
      {#each visible as app, i (app.name)}
        {@const icon = iconUrl(app)}
        {@const link = primaryLink(app)}
        <article class="card panel">
          <div class="icon" style="--h: {hues[i % hues.length]}">
            {#if icon}
              <img src={icon} alt="" loading="lazy" />
            {:else}
              <span>{initials(app)}</span>
            {/if}
          </div>
          <div class="info">
            <h3>{app.name}</h3>
            <p class="desc">{app.description}</p>
            <p class="cat">{app.category}</p>
          </div>
          {#if link}
            <a href={link.href} target="_blank" rel="noopener noreferrer" class="get">
              {link.kind === "appStore" ? "Get" : link.kind === "github" ? "Code" : "Open"}
            </a>
          {/if}
          <div class="chips">
            {#each app.technologies.slice(0, 3) as tech (tech)}
              <span>{tech}</span>
            {/each}
          </div>
        </article>
      {/each}
    </section>
  </div>
</div>

<style>
  .glass-page {
    --bg: #f2f2f7;
    --text: #1c1c1e;
    --soft: #6e6e73;
    --panel: rgb(255 255 255 / 0.62);
    --stroke: rgb(255 255 255 / 0.8);
    --chip: rgb(120 120 128 / 0.12);
    --accent: #007aff;
    --shadow: 0 1px 2px rgb(0 0 0 / 0.04), 0 12px 32px -12px rgb(0 0 0 / 0.14);

    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Space Grotesk", system-ui, sans-serif;
    min-height: 100vh;
    overflow: hidden;
    padding: 2rem 1rem 4rem;
    position: relative;
  }

  @media (prefers-color-scheme: dark) {
    .glass-page {
      --bg: #000;
      --text: #f5f5f7;
      --soft: #98989d;
      --panel: rgb(44 44 46 / 0.55);
      --stroke: rgb(255 255 255 / 0.08);
      --chip: rgb(120 120 128 / 0.24);
      --accent: #0a84ff;
      --shadow: 0 12px 32px -12px rgb(0 0 0 / 0.6);
    }
  }

  .blob {
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.55;
    pointer-events: none;
    position: absolute;
  }

  .b1 { background: #ff9f0a; height: 420px; left: -120px; top: -120px; width: 420px; }
  .b2 { background: #30d158; height: 360px; right: -80px; top: 280px; width: 360px; }
  .b3 { background: #5e5ce6; bottom: 10%; height: 480px; left: 30%; width: 480px; }

  .wrap { margin: 0 auto; max-width: 1080px; position: relative; }

  .panel {
    -webkit-backdrop-filter: saturate(180%) blur(24px);
    backdrop-filter: saturate(180%) blur(24px);
    background: var(--panel);
    border: 1px solid var(--stroke);
    border-radius: 28px;
    box-shadow: var(--shadow);
  }

  .hero {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    padding: 1.75rem;
  }

  .avatar {
    border-radius: 50%;
    height: 88px;
    object-fit: cover;
    width: 88px;
  }

  .hero-text { flex: 1; min-width: 220px; }

  .eyebrow {
    color: var(--soft);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  h1, h2, h3 { font-family: inherit; }

  h1 { font-size: clamp(2.25rem, 5vw, 3.25rem); font-weight: 700; letter-spacing: -0.03em; line-height: 1.05; }
  h2 { font-size: 1.75rem; font-weight: 700; letter-spacing: -0.02em; }
  .sub { color: var(--soft); font-size: 1.0625rem; margin-top: 0.25rem; }

  .socials { display: flex; flex-wrap: wrap; gap: 0.5rem; }

  .pill {
    background: var(--chip);
    border-radius: 999px;
    color: var(--text);
    font-size: 0.875rem;
    font-weight: 600;
    padding: 0.5rem 1rem;
    transition: background 150ms ease;
  }

  .pill:hover { background: rgb(120 120 128 / 0.24); }

  .saas {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: space-between;
    margin-top: 1rem;
    padding: 1.5rem 1.75rem;
  }

  .cta {
    background: var(--accent);
    border-radius: 999px;
    color: white;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    transition: transform 150ms ease, filter 150ms ease;
  }

  .cta:hover { filter: brightness(1.1); transform: scale(1.03); }

  .filters {
    display: flex;
    gap: 0.5rem;
    margin: 2rem 0 1rem;
    overflow-x: auto;
    padding-bottom: 4px;
    scrollbar-width: none;
  }

  .filters button {
    background: var(--chip);
    border-radius: 999px;
    color: var(--text);
    cursor: pointer;
    flex-shrink: 0;
    font-size: 0.875rem;
    font-weight: 600;
    padding: 0.4rem 0.9rem;
    transition: background 150ms ease, color 150ms ease;
  }

  .filters button.selected { background: var(--text); color: var(--bg); }

  .shelf {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }

  .card {
    display: grid;
    gap: 0.75rem 1rem;
    grid-template-areas: "icon info get" "chips chips chips";
    grid-template-columns: auto 1fr auto;
    padding: 1.25rem;
    transition: transform 200ms ease;
  }

  .card:hover { transform: translateY(-3px); }

  .icon {
    align-items: center;
    background: linear-gradient(145deg, hsl(var(--h) 90% 62%), hsl(calc(var(--h) + 40) 80% 48%));
    border-radius: 22%;
    box-shadow: 0 4px 12px -4px rgb(0 0 0 / 0.3);
    color: white;
    display: flex;
    font-size: 1.25rem;
    font-weight: 700;
    grid-area: icon;
    height: 64px;
    justify-content: center;
    overflow: hidden;
    width: 64px;
  }

  .icon img { height: 100%; object-fit: cover; width: 100%; }

  .info { grid-area: info; min-width: 0; }
  .info h3 { font-size: 1.0625rem; font-weight: 600; letter-spacing: -0.01em; }
  .desc { color: var(--soft); font-size: 0.875rem; line-height: 1.35; margin-top: 0.125rem; }
  .cat { color: var(--soft); font-size: 0.75rem; margin-top: 0.25rem; opacity: 0.8; }

  .get {
    align-self: center;
    background: var(--chip);
    border-radius: 999px;
    color: var(--accent);
    font-size: 0.875rem;
    font-weight: 700;
    grid-area: get;
    padding: 0.35rem 1.1rem;
    text-transform: uppercase;
    transition: background 150ms ease;
  }

  .get:hover { background: rgb(120 120 128 / 0.24); }

  .chips { display: flex; flex-wrap: wrap; gap: 0.375rem; grid-area: chips; }

  .chips span {
    background: var(--chip);
    border-radius: 6px;
    color: var(--soft);
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.2rem 0.5rem;
  }

  @media (max-width: 400px) {
    .shelf { grid-template-columns: 1fr; }
  }
</style>
