<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  let selected = $state(apps[0]);
</script>

<svelte:head>
  <title>TopScrech HD</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600&display=swap" />
</svelte:head>

<div class="desktop">
  <nav class="menubar">
    <span class="apple" aria-hidden="true"></span>
    <strong>File</strong>
    <span>Edit</span>
    <span>View</span>
    <span>Special</span>
    <span class="clock">TopScrech HD</span>
  </nav>

  <div class="stage">
    <section class="window about">
      <header class="titlebar"><span class="close"></span><h1>About This Developer</h1></header>
      <div class="content about-body">
        <img src="/sergei.webp" alt="Sergei Saliukov" />
        <div>
          <p class="big">Sergei Saliukov</p>
          <p>a.k.a. TopScrech</p>
          <p class="note">iOS developer building open-source apps, libraries &amp; more</p>
          <ul class="contacts">
            {#each socials as social (social.label)}
              <li><a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{social.label}…</a></li>
            {/each}
          </ul>
        </div>
      </div>
    </section>

    <section class="window alert">
      <div class="content alert-body">
        <span class="alert-icon" aria-hidden="true">!</span>
        <div>
          <p><strong>SaaS: Sergei as a Service</strong></p>
          <p>Available for any type of collaboration. Would you like to get in touch?</p>
          <div class="buttons">
            <a class="btn" href="https://t.me/TopScrech" target="_blank" rel="noopener noreferrer">Telegram</a>
            <a class="btn default" href="mailto:topscrech@icloud.com">Email</a>
          </div>
        </div>
      </div>
    </section>

    <section class="window finder">
      <header class="titlebar"><span class="close"></span><h2>Applications</h2></header>
      <div class="status">
        <span>{apps.length} items</span><span>Click an icon for info</span>
      </div>
      <div class="content icons">
        {#each apps as app (app.name)}
          {@const icon = iconUrl(app)}
          <button class="icon" class:active={selected === app} onclick={() => (selected = app)}>
            <span class="glyph">
              {#if icon}
                <img src={icon} alt="" loading="lazy" />
              {:else}
                {initials(app)}
              {/if}
            </span>
            <span class="label">{app.name}</span>
          </button>
        {/each}
      </div>
    </section>

    <section class="window info" aria-live="polite">
      <header class="titlebar"><span class="close"></span><h2>{selected.name} Info</h2></header>
      <div class="content">
        <p class="big">{selected.name}</p>
        <dl>
          <dt>Kind:</dt><dd>{selected.category}</dd>
          <dt>Where:</dt><dd>{selected.description}</dd>
          <dt>Uses:</dt><dd>{selected.technologies.join(", ")}</dd>
        </dl>
        <div class="buttons">
          {#each appLinks(selected) as link (link.kind)}
            <a class="btn" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
          {/each}
        </div>
      </div>
    </section>
  </div>
</div>

<style>
  .desktop {
    --ink: #000;
    --paper: #fff;
    --desk: #6b7bb0;
    --hilite: #000;

    background-color: var(--desk);
    background-image:
      radial-gradient(#0003 1px, transparent 1px),
      radial-gradient(#fff2 1px, transparent 1px);
    background-position: 0 0, 2px 2px;
    background-size: 4px 4px;
    color: var(--ink);
    font-family: "Pixelify Sans", Geneva, Chicago, monospace;
    font-size: 15px;
    min-height: 100vh;
    padding-bottom: 3rem;
  }

  .menubar {
    align-items: center;
    background: var(--paper);
    border-bottom: 2px solid var(--ink);
    display: flex;
    gap: 1.25rem;
    padding: 0.3rem 1rem;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .apple {
    background: linear-gradient(#61bb46 0 17%, #fdb827 17% 33%, #f5821f 33% 50%, #e03a3e 50% 67%, #963d97 67% 83%, #009ddc 83%);
    border-radius: 45% 45% 50% 50%;
    height: 14px;
    width: 12px;
  }

  .clock { margin-left: auto; }

  .stage {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    margin: 2rem auto 0;
    max-width: 1040px;
    padding: 0 1rem;
  }

  .window {
    background: var(--paper);
    border: 2px solid var(--ink);
    box-shadow: 4px 4px 0 var(--ink);
  }

  .about { transform: rotate(-0.4deg); }
  .alert { align-self: start; border-width: 3px; outline: 2px solid var(--ink); outline-offset: 3px; transform: rotate(0.6deg); }
  .finder { grid-column: 1 / 2; }

  .titlebar {
    align-items: center;
    background: repeating-linear-gradient(var(--paper) 0 1px, var(--ink) 1px 2px) 0 3px / 100% calc(100% - 6px) no-repeat, var(--paper);
    border-bottom: 2px solid var(--ink);
    display: flex;
    justify-content: center;
    padding: 0.25rem;
    position: relative;
  }

  .titlebar h1, .titlebar h2 {
    background: var(--paper);
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    padding: 0 0.6rem;
  }

  .close {
    background: var(--paper);
    border: 2px solid var(--ink);
    height: 14px;
    left: 0.5rem;
    position: absolute;
    width: 14px;
  }

  .content { padding: 1rem; }

  .about-body { align-items: center; display: flex; gap: 1rem; }

  .about-body img {
    border: 2px solid var(--ink);
    filter: grayscale(1) contrast(1.3);
    height: 96px;
    image-rendering: pixelated;
    object-fit: cover;
    width: 96px;
  }

  .big { font-size: 1.5rem; font-weight: 600; line-height: 1.1; }
  .note { margin-top: 0.5rem; }

  .contacts { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; margin-top: 0.5rem; }

  a { color: inherit; text-decoration: underline; }
  a:hover { background: var(--hilite); color: var(--paper); text-decoration: none; }

  .alert-body { display: flex; gap: 1rem; }

  .alert-icon {
    align-items: center;
    border: 3px solid var(--ink);
    border-radius: 50%;
    display: flex;
    flex-shrink: 0;
    font-size: 1.75rem;
    font-weight: 600;
    height: 48px;
    justify-content: center;
    width: 48px;
  }

  .buttons { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: flex-end; margin-top: 1rem; }

  .btn {
    border: 2px solid var(--ink);
    border-radius: 8px;
    min-width: 5.5rem;
    padding: 0.25rem 1rem;
    text-align: center;
    text-decoration: none;
  }

  .btn.default { box-shadow: 0 0 0 2px var(--paper), 0 0 0 5px var(--ink); }

  .status {
    border-bottom: 2px solid var(--ink);
    display: flex;
    font-size: 13px;
    justify-content: space-between;
    padding: 0.2rem 0.75rem;
  }

  .icons {
    display: grid;
    gap: 1rem 0.5rem;
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  }

  .icon {
    align-items: center;
    background: none;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.25rem;
  }

  .glyph {
    align-items: center;
    background: var(--paper);
    border: 2px solid var(--ink);
    border-radius: 10px;
    display: flex;
    font-size: 1.25rem;
    font-weight: 600;
    height: 56px;
    justify-content: center;
    overflow: hidden;
    width: 56px;
  }

  .glyph img { height: 100%; image-rendering: pixelated; object-fit: cover; width: 100%; }

  .label {
    font-size: 13px;
    line-height: 1.15;
    padding: 0 0.2rem;
    text-align: center;
  }

  .icon.active .glyph { filter: invert(1); }
  .icon.active .label { background: var(--hilite); color: var(--paper); }

  .info { align-self: start; position: sticky; top: 3rem; }

  dl {
    display: grid;
    gap: 0.35rem 0.75rem;
    grid-template-columns: auto 1fr;
    margin-top: 0.75rem;
  }

  dt { font-weight: 600; text-align: right; }

  @media (max-width: 760px) {
    .stage { grid-template-columns: 1fr; }
    .finder { grid-column: auto; }
    .info { position: static; }
    .about, .alert { transform: none; }
    .menubar span:not(.apple):not(.clock) { display: none; }
  }
</style>
