<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  const categories = [...new Set(apps.map((app) => app.category))];
</script>

<svelte:head>
  <title>TopScrech / Work</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;900&display=swap" />
</svelte:head>

<div class="swiss">
  <header class="top grid">
    <span class="c1">Sergei Saliukov</span>
    <span class="c2">iOS Developer</span>
    <nav class="c3">
      {#each socials as social (social.label)}
        <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{social.label}</a>
      {/each}
    </nav>
  </header>

  <section class="hero grid">
    <h1>Top<br />Screch<span class="square" aria-hidden="true"></span></h1>
    <p class="lede">
      Building open-source apps, libraries &amp; more for iOS and macOS. {apps.length} projects across
      {categories.length} categories.
    </p>
    <div class="saas">
      <span class="saas-label">SaaS</span>
      <p>Sergei as a Service.<br />Available for any type of collaboration.</p>
    </div>
  </section>

  <section class="work">
    <div class="work-head grid">
      <span>No.</span>
      <span>Project</span>
      <span class="hide-sm">Category</span>
      <span class="hide-sm">Technology</span>
      <span class="right">Links</span>
    </div>
    {#each apps as app, i (app.name)}
      <article class="row grid">
        <span class="no">{String(i + 1).padStart(2, "0")}</span>
        <div>
          <h2>{app.name}</h2>
          <p>{app.description}</p>
        </div>
        <span class="hide-sm">{app.category}</span>
        <span class="hide-sm tech">{app.technologies.join(", ")}</span>
        <span class="right links">
          {#each appLinks(app) as link (link.kind)}
            <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}&nbsp;↗</a>
          {/each}
        </span>
      </article>
    {/each}
  </section>

  <footer class="grid foot">
    <span>TopScrech.dev</span>
    <span class="right">Zürich-style grid, no ornaments</span>
  </footer>
</div>

<style>
  .swiss {
    --paper: #ffffff;
    --ink: #0a0a0a;
    --grey: #767676;
    --red: #e3000f;

    background: var(--paper);
    color: var(--ink);
    font-family: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 15px;
    min-height: 100vh;
    padding: 0 clamp(1rem, 3vw, 2.5rem) 2rem;
  }

  @media (prefers-color-scheme: dark) {
    .swiss { --paper: #0a0a0a; --ink: #f2f2f2; --grey: #8a8a8a; }
  }

  .grid {
    display: grid;
    gap: 0 1.5rem;
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .top {
    border-bottom: 1px solid var(--ink);
    font-weight: 500;
    padding: 1.25rem 0 0.75rem;
  }

  .c1 { grid-column: 1 / 4; }
  .c2 { color: var(--grey); grid-column: 4 / 7; }
  .c3 { display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; grid-column: 7 / -1; justify-content: flex-end; }

  a { color: inherit; text-decoration: none; }
  a:hover { color: var(--red); }

  .hero {
    align-items: end;
    border-bottom: 1px solid var(--ink);
    padding: 3rem 0 2rem;
    row-gap: 2rem;
  }

  h1 {
    font-family: inherit;
    font-size: clamp(4rem, 17vw, 15rem);
    font-weight: 900;
    grid-column: 1 / -1;
    letter-spacing: -0.065em;
    line-height: 0.82;
    text-transform: uppercase;
  }

  .square {
    background: var(--red);
    display: inline-block;
    height: 0.18em;
    margin-left: 0.06em;
    width: 0.18em;
  }

  .lede {
    font-size: clamp(1.125rem, 2vw, 1.5rem);
    font-weight: 500;
    grid-column: 1 / 8;
    letter-spacing: -0.01em;
    line-height: 1.3;
  }

  .saas { grid-column: 9 / -1; }

  .saas-label {
    background: var(--red);
    color: #fff;
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    margin-bottom: 0.5rem;
    padding: 0.2rem 0.5rem;
    text-transform: uppercase;
  }

  .saas p { font-weight: 500; line-height: 1.4; }

  .work-head {
    color: var(--grey);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    padding: 2.5rem 0 0.5rem;
    text-transform: uppercase;
  }

  .work-head > :nth-child(1), .row > :nth-child(1) { grid-column: 1 / 2; }
  .work-head > :nth-child(2), .row > :nth-child(2) { grid-column: 2 / 6; }
  .work-head > :nth-child(3), .row > :nth-child(3) { grid-column: 6 / 8; }
  .work-head > :nth-child(4), .row > :nth-child(4) { grid-column: 8 / 11; }
  .work-head > :nth-child(5), .row > :nth-child(5) { grid-column: 11 / -1; }

  .row {
    align-items: baseline;
    border-top: 1px solid var(--ink);
    padding: 1rem 0 1.25rem;
    position: relative;
  }

  .row::before {
    background: var(--red);
    content: "";
    height: 3px;
    left: 0;
    position: absolute;
    top: -2px;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
    width: 100%;
  }

  .row:hover::before { transform: scaleX(1); }

  .no { color: var(--red); font-weight: 700; font-variant-numeric: tabular-nums; }

  h2 {
    font-family: inherit;
    font-size: clamp(1.375rem, 2.4vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.05;
  }

  .row p { color: var(--grey); margin-top: 0.25rem; }
  .tech { color: var(--grey); line-height: 1.4; }
  .right { text-align: right; }
  .links { display: flex; flex-direction: column; align-items: flex-end; font-weight: 500; gap: 0.125rem; }

  .foot {
    border-top: 1px solid var(--ink);
    color: var(--grey);
    font-size: 0.75rem;
    margin-top: 2rem;
    padding-top: 0.75rem;
  }

  .foot > :first-child { grid-column: 1 / 7; }
  .foot > :last-child { grid-column: 7 / -1; }

  @media (max-width: 760px) {
    .c1 { grid-column: 1 / 7; }
    .c2 { grid-column: 7 / -1; text-align: right; }
    .c3 { grid-column: 1 / -1; justify-content: flex-start; margin-top: 0.5rem; }
    .lede, .saas { grid-column: 1 / -1; }
    .hide-sm { display: none; }
    .work-head > :nth-child(1), .row > :nth-child(1) { grid-column: 1 / 3; }
    .work-head > :nth-child(2), .row > :nth-child(2) { grid-column: 3 / -1; }
    .work-head > :nth-child(5), .row > :nth-child(5) { grid-column: 3 / -1; }
    .work-head > :nth-child(5) { display: none; }
    .right { text-align: left; }
    .links { align-items: flex-start; flex-direction: row; gap: 1rem; margin-top: 0.5rem; }
  }
</style>
