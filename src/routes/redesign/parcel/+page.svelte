<script lang="ts">
  import { apps } from "$lib/data/apps";
  import type { App } from "$lib/data/app";
  import { appLinks, socials } from "$lib/redesign/links";

  // Code 39 only knows uppercase letters, digits and a few symbols
  const tracking = (app: App) =>
    String(app.downloads.appStore ?? app.downloads.github ?? app.name)
      .toUpperCase()
      .replace(/[^0-9A-Z\-. /$+%]/g, "");

  const tilts = [-1.2, 0.8, -0.4, 1.4, -1, 0.5, -1.6, 1, -0.6, 1.3, -0.9];
</script>

<svelte:head>
  <title>Shipped by TopScrech</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Libre+Barcode+39+Text&display=swap" />
</svelte:head>

<div class="page">
  <div class="tape" aria-hidden="true">
    <span>Sergei as a Service, open for collaboration</span>
    <span>Sergei as a Service, open for collaboration</span>
    <span>Sergei as a Service, open for collaboration</span>
  </div>

  <div class="wrap">
    <header class="label hero">
      <div class="row top">
        <p class="carrier">TopScrech</p>
        <p class="service">Priority, one developer</p>
      </div>

      <div class="row address">
        <div>
          <p class="field">From</p>
          <p>Sergei Saliukov<br />iOS &amp; macOS developer</p>
        </div>
        <div>
          <p class="field">Deliver to</p>
          <p>Your iPhone, iPad or Mac</p>
        </div>
      </div>

      <h1>{apps.length} apps, packed and shipped.</h1>

      <div class="row contents">
        <p>Contents: open-source apps, libraries &amp; more. Mostly Swift, mostly utilities that watch over your hardware.</p>
        <p class="barcode" aria-hidden="true">*TOPSCRECH*</p>
      </div>
    </header>

    <section aria-labelledby="shipments">
      <h2 id="shipments">Shipments</h2>
      <ul class="labels">
        {#each apps as app, i (app.name)}
          {@const links = appLinks(app)}
          {@const code = tracking(app)}
          <li class="label small" style="--tilt: {tilts[i % tilts.length]}deg">
            <div class="row top">
              <p class="carrier">{app.category}</p>
              <p class="service">Ships via {links.map((l) => l.label).join(" and ")}</p>
            </div>
            <h3>{app.name}</h3>
            <p class="what">{app.description}</p>
            <p class="packed"><span class="field">Packed with</span> {app.technologies.join(", ")}</p>
            <p class="barcode" aria-hidden="true" style="--fit: {Math.min(1, 12 / code.length)}">*{code}*</p>
            <p class="tracks">
              {#each links as link (link.kind)}
                <a href={link.href} target="_blank" rel="noopener noreferrer">Track on {link.label}</a>
              {/each}
            </p>
          </li>
        {/each}
      </ul>
    </section>

    <section class="label return" aria-labelledby="return">
      <h2 id="return">Send something back</h2>
      <p>Have a project in mind? I'm available for any kind of collaboration.</p>
      <ul>
        {#each socials as social (social.label)}
          <li>
            <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
              <span class="field">{social.label}</span>
              <span>{social.handle}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  </div>
</div>

<style>
  /* app.css sets a global serif on headings */
  h1,
  h2,
  h3 {
    font-family: inherit;
  }

  .page {
    --kraft: #c39a6b;
    --kraft-dark: #a57e52;
    --label: #fbfbf7;
    --ink: #1a1a1a;
    --tape: rgb(222 196 150 / 0.82);
    --stamp: #c8102e;
    min-height: 100vh;
    overflow-x: clip;
    color: var(--ink);
    font-family: "Archivo", system-ui, sans-serif;
    font-variation-settings: "wdth" 100;
    font-size: 1rem;
    line-height: 1.45;
    background-color: var(--kraft);
    /* Corrugated cardboard fibres */
    background-image:
      repeating-linear-gradient(90deg, rgb(0 0 0 / 0.025) 0 2px, transparent 2px 9px),
      radial-gradient(circle at 20% 30%, rgb(255 255 255 / 0.08), transparent 40%),
      radial-gradient(circle at 80% 70%, rgb(0 0 0 / 0.06), transparent 45%);
  }

  .tape {
    display: flex;
    gap: 4rem;
    padding: 0.7rem 0;
    background: var(--tape);
    border-block: 1px solid rgb(255 255 255 / 0.35);
    box-shadow: 0 2px 6px rgb(0 0 0 / 0.12);
    white-space: nowrap;
    overflow: hidden;
    color: #6b4a22;
    font-variation-settings: "wdth" 125;
    font-weight: 800;
    font-size: 0.95rem;
    rotate: -1deg;
    margin: 1.5rem -2rem 0;
  }

  .wrap {
    max-width: 1140px;
    margin: 0 auto;
    padding: 2.5rem clamp(16px, 4vw, 48px) 5rem;
  }

  .label {
    background: var(--label);
    box-shadow: 0 1px 0 rgb(0 0 0 / 0.1), 0 10px 20px -12px rgb(60 35 10 / 0.55);
    border-radius: 3px;
  }

  .hero {
    max-width: 760px;
    border: 3px solid var(--ink);
  }

  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: 3px solid var(--ink);
  }

  .row > * {
    margin: 0;
    padding: 0.8rem 1.1rem;
  }

  .row > * + * {
    border-left: 3px solid var(--ink);
  }

  .carrier {
    font-variation-settings: "wdth" 125;
    font-weight: 900;
    font-size: 1.15rem;
  }

  .service {
    font-weight: 600;
    text-align: right;
  }

  .field {
    display: block;
    margin: 0 0 0.2rem;
    font-weight: 800;
    font-size: 0.8125rem;
  }

  .address p {
    margin: 0;
  }

  .address div {
    padding: 0.9rem 1.1rem;
  }

  h1 {
    margin: 0;
    padding: 1.25rem 1.1rem 1.4rem;
    border-bottom: 3px solid var(--ink);
    font-variation-settings: "wdth" 62;
    font-weight: 900;
    font-size: clamp(2.8rem, 9vw, 6rem);
    line-height: 0.9;
    letter-spacing: -0.01em;
    text-wrap: balance;
  }

  .contents {
    border-bottom: 0;
    align-items: center;
  }

  .barcode {
    margin: 0;
    font-family: "Libre Barcode 39 Text", monospace;
    font-size: 3.2rem;
    line-height: 1;
    text-align: center;
    overflow: hidden;
    white-space: nowrap;
  }

  h2 {
    margin: 4rem 0 1.5rem;
    font-variation-settings: "wdth" 125;
    font-weight: 900;
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: var(--ink);
  }

  .labels {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
    gap: 2rem 1.75rem;
  }

  .small {
    display: flex;
    flex-direction: column;
    border: 2px solid var(--ink);
    rotate: var(--tilt);
  }

  .small .row {
    border-bottom-width: 2px;
  }

  .small .row > * + * {
    border-left-width: 2px;
  }

  .small .carrier {
    font-size: 0.95rem;
  }

  .small .service {
    font-size: 0.8125rem;
    align-self: center;
  }

  h3 {
    margin: 0;
    padding: 0.9rem 1rem 0;
    font-variation-settings: "wdth" 62;
    font-weight: 900;
    font-size: 2.4rem;
    line-height: 0.95;
  }

  .what,
  .packed {
    margin: 0;
    padding: 0.5rem 1rem 0;
  }

  .packed {
    font-size: 0.875rem;
  }

  .small .barcode {
    margin-top: auto;
    padding: 1rem 1rem 0;
    font-size: calc(2.6rem * var(--fit, 1));
  }

  .tracks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
    margin: 0;
    padding: 0.6rem 1rem 0.9rem;
    border-top: 2px dashed var(--ink);
    margin-top: 0.6rem;
  }

  a {
    color: var(--ink);
    font-weight: 700;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }

  a:hover {
    color: var(--stamp);
  }

  a:focus-visible {
    outline: 3px solid var(--stamp);
    outline-offset: 3px;
  }

  .return {
    margin-top: 4.5rem;
    padding: 1.5rem 1.5rem 1.75rem;
    border: 3px dashed var(--stamp);
    max-width: 760px;
    margin-left: auto;
    rotate: 0.6deg;
  }

  .return h2 {
    margin: 0 0 0.5rem;
    color: var(--stamp);
  }

  .return p {
    margin: 0 0 1.25rem;
  }

  .return ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: 1rem 1.5rem;
  }

  .return a {
    display: block;
    text-decoration: none;
    overflow-wrap: anywhere;
    font-weight: 500;
  }

  .return a:hover span:last-child {
    text-decoration: underline;
  }

  @media (max-width: 560px) {
    .row {
      grid-template-columns: 1fr;
    }
    .row > * + * {
      border-left: 0;
      border-top: 3px solid var(--ink);
    }
    .small .row > * + * {
      border-top-width: 2px;
    }
    .service {
      text-align: left;
    }
  }
</style>
