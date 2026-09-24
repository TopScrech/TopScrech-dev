<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  const [featured, ...rest] = apps;
  const year = new Date().getFullYear();
</script>

<svelte:head>
  <title>TopScrech — The Index</title>
</svelte:head>

<div class="paper">
  <div class="wrap">
    <header class="masthead">
      <span>Vol. {year}</span>
      <span class="brand">TopScrech</span>
      <span>{apps.length} apps</span>
    </header>

    <section class="hero">
      <p class="kicker">Portfolio of Sergei Saliukov</p>
      <h1>Small, sharp apps for <em>Apple</em> platforms.</h1>
      <p class="dek">
        An iOS developer building open-source apps, libraries &amp; more — from fan controllers to
        Minecraft server trackers. Also available as <strong>SaaS</strong>: Sergei as a Service, for any kind of collaboration.
      </p>
      <nav class="byline">
        {#each socials as social (social.label)}
          <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{social.label}</a>
        {/each}
      </nav>
    </section>

    <section class="feature">
      <p class="label">Featured — {featured.category}</p>
      <h2>{featured.name}</h2>
      <p class="feature-desc">{featured.description}. Built with {featured.technologies.join(", ")}.</p>
      <div class="feature-links">
        {#each appLinks(featured) as link (link.kind)}
          <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} →</a>
        {/each}
      </div>
    </section>

    <section class="index">
      <h2 class="section-title">The Index</h2>
      <ol>
        {#each rest as app, i (app.name)}
          <li>
            <span class="num">{String(i + 2).padStart(2, "0")}</span>
            <div class="entry">
              <h3>{app.name}</h3>
              <p>{app.description}</p>
            </div>
            <span class="meta">
              <span class="cat">{app.category}</span>
              <span class="tech">{app.technologies.slice(0, 3).join(" · ")}</span>
            </span>
            <span class="links">
              {#each appLinks(app) as link (link.kind)}
                <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
              {/each}
            </span>
          </li>
        {/each}
      </ol>
    </section>

    <footer class="colophon">
      <span>Set in Fraunces &amp; Space Grotesk</span>
      <span>© {year} Sergei Saliukov</span>
    </footer>
  </div>
</div>

<style>
  .paper {
    --paper: #f4efe6;
    --ink: #1b1813;
    --soft: #6f675a;
    --rule: #cfc5b4;
    --accent: #b8431f;

    background: var(--paper);
    color: var(--ink);
    font-family: "Space Grotesk", system-ui, sans-serif;
    min-height: 100vh;
    padding: 0 1rem 3rem;
  }

  .wrap { margin: 0 auto; max-width: 1100px; }

  .masthead {
    align-items: center;
    border-bottom: 3px double var(--ink);
    display: grid;
    font-size: 0.75rem;
    grid-template-columns: 1fr auto 1fr;
    letter-spacing: 0.14em;
    padding: 1.25rem 0 0.75rem;
    text-transform: uppercase;
  }

  .masthead span:last-child { text-align: right; }

  .brand {
    font-family: "Fraunces", Georgia, serif;
    font-size: 1.5rem;
    font-weight: 900;
    letter-spacing: -0.01em;
    text-transform: none;
  }

  .hero {
    border-bottom: 1px solid var(--rule);
    padding: 4rem 0 3rem;
  }

  .kicker, .label {
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  h1 {
    font-family: "Fraunces", Georgia, serif;
    font-size: clamp(2.75rem, 8vw, 6.5rem);
    font-weight: 500;
    letter-spacing: -0.035em;
    line-height: 0.95;
    margin-top: 1rem;
    max-width: 14ch;
  }

  h1 em { color: var(--accent); font-style: italic; }

  .dek {
    color: var(--soft);
    font-size: 1.125rem;
    line-height: 1.6;
    margin-top: 1.75rem;
    max-width: 58ch;
  }

  .dek strong { color: var(--ink); }

  .byline { display: flex; flex-wrap: wrap; gap: 1.5rem; margin-top: 1.75rem; }

  a {
    color: inherit;
    text-decoration: underline;
    text-decoration-color: var(--rule);
    text-underline-offset: 4px;
    transition: text-decoration-color 150ms ease, color 150ms ease;
  }

  a:hover { color: var(--accent); text-decoration-color: currentColor; }

  .feature {
    border-bottom: 1px solid var(--rule);
    display: grid;
    gap: 0.75rem 3rem;
    grid-template-columns: 1fr 1fr;
    padding: 3rem 0;
  }

  .feature .label { grid-column: 1 / -1; }

  .feature h2 {
    font-family: "Fraunces", Georgia, serif;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-style: italic;
    font-weight: 500;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  .feature-desc { font-size: 1.125rem; line-height: 1.6; }
  .feature-links { display: flex; gap: 1.5rem; grid-column: 2; font-weight: 700; }

  .section-title {
    font-family: "Fraunces", Georgia, serif;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    padding: 2.5rem 0 1rem;
    text-transform: uppercase;
  }

  ol { border-top: 2px solid var(--ink); }

  li {
    align-items: baseline;
    border-bottom: 1px solid var(--rule);
    display: grid;
    gap: 0.25rem 1.5rem;
    grid-template-columns: 3rem minmax(0, 2fr) minmax(0, 1.4fr) auto;
    padding: 1.25rem 0;
    transition: background 150ms ease;
  }

  li:hover { background: #ebe4d7; }

  .num {
    color: var(--accent);
    font-family: "Fraunces", Georgia, serif;
    font-size: 1.25rem;
    font-style: italic;
  }

  .entry h3 {
    font-family: "Fraunces", Georgia, serif;
    font-size: 1.75rem;
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  .entry p { color: var(--soft); margin-top: 0.25rem; }

  .meta { display: flex; flex-direction: column; font-size: 0.8125rem; gap: 0.125rem; }
  .cat { font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
  .tech { color: var(--soft); }

  .links { display: flex; font-size: 0.875rem; gap: 1rem; justify-content: flex-end; }

  .colophon {
    color: var(--soft);
    display: flex;
    font-size: 0.75rem;
    justify-content: space-between;
    letter-spacing: 0.12em;
    padding-top: 2.5rem;
    text-transform: uppercase;
  }

  @media (max-width: 760px) {
    .masthead { grid-template-columns: 1fr auto; }
    .masthead span:first-child { display: none; }
    .feature { grid-template-columns: 1fr; }
    .feature-links { grid-column: 1; }
    li { grid-template-columns: 2.5rem minmax(0, 1fr); }
    .meta, .links { grid-column: 2; justify-content: flex-start; }
    .colophon { flex-direction: column; gap: 0.5rem; }
  }
</style>
