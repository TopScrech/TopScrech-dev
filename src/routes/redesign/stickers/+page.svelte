<script lang="ts">
  import { apps } from "$lib/data/apps";
  import type { App } from "$lib/data/app";
  import { appLinks, iconUrl, socials } from "$lib/redesign/links";

  const inks = ["#ff5a4e", "#ffc83d", "#5fb8ff", "#3fd6a0", "#9b7bff"];
  const tilts = [-7, 4, -3, 8, -5, 2, 6, -9, 3, -4, 7];
  const sizes = ["m", "s", "l", "s", "m", "m", "l", "s", "m", "s", "m"];

  let dialog: HTMLDialogElement;
  let selected = $state<App | null>(null);

  const open = (app: App) => {
    selected = app;
    dialog.showModal();
  };
</script>

<svelte:head>
  <title>TopScrech's laptop</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Onest:wght@400;500;700&display=swap" />
</svelte:head>

<div class="page">
  <header class="lid">
    <div class="lid-inner">
      <div class="slab name" style="--tilt: -3deg; --i: 0">
        <h1>TopScrech</h1>
        <p>Sergei Saliukov, iOS developer</p>
      </div>

      <ul class="stickers" aria-label="Apps. Pick a sticker to see details">
        {#each apps as app, i (app.name)}
          {@const icon = iconUrl(app)}
          <li class="size-{sizes[i % sizes.length]}" style="--tilt: {tilts[i % tilts.length]}deg; --i: {i + 1}; --ink: {inks[i % inks.length]}">
            <button type="button" class="sticker" class:type={!icon} onclick={() => open(app)}>
              {#if icon}
                <img src={icon} alt="" width="160" height="160" />
                <span class="sr-only">{app.name}</span>
              {:else}
                <span class="word">{app.name}</span>
              {/if}
            </button>
          </li>
        {/each}
        <li class="size-m" style="--tilt: 5deg; --i: {apps.length + 1}">
          <a class="sticker slogan" href="mailto:topscrech@icloud.com">
            <span>Sergei<br />as a<br />Service</span>
          </a>
        </li>
      </ul>
    </div>
  </header>

  <main class="below">
    <section class="about">
      <h2>Every sticker is an app I made.</h2>
      <p>
        Mac utilities, widgets, Safari extensions and a few iPhone apps. Most of them are open source on GitHub. Tap a
        sticker on the lid to read about it.
      </p>
    </section>

    <section class="hire">
      <h2>Sergei as a Service</h2>
      <p>Available for any kind of collaboration, from a single widget to a whole app.</p>
      <ul class="socials">
        {#each socials as social (social.label)}
          <li>
            <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
              <strong>{social.label}</strong>
              <span>{social.handle}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  </main>

  <dialog bind:this={dialog} onclose={() => (selected = null)} aria-labelledby="sheet-title">
    {#if selected}
      {@const icon = iconUrl(selected)}
      <div class="sheet">
        {#if icon}
          <img src={icon} alt="" width="88" height="88" />
        {/if}
        <p class="cat">{selected.category}</p>
        <h2 id="sheet-title">{selected.name}</h2>
        <p>{selected.description}.</p>
        <p class="tech">Built with {selected.technologies.join(", ")}</p>
        <div class="actions">
          {#each appLinks(selected) as link (link.kind)}
            <a href={link.href} target="_blank" rel="noopener noreferrer">Open on {link.label}</a>
          {/each}
        </div>
        <form method="dialog">
          <button class="close">Close</button>
        </form>
      </div>
    {/if}
  </dialog>
</div>

<style>
  .page {
    --lid: #2a3242;
    --lid-hi: #3a4559;
    --paper: #ffffff;
    --text: #1d2230;
    --muted: #5b6272;
    --sun: #ffc83d;
    min-height: 100vh;
    overflow-x: clip;
    background: #e9ebef;
    color: var(--text);
    font-family: "Onest", system-ui, sans-serif;
    font-size: 1.0625rem;
    line-height: 1.55;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .lid {
    padding: clamp(12px, 3vw, 40px);
  }

  .lid-inner {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(28px, 5vw, 72px) clamp(16px, 4vw, 64px) clamp(40px, 6vw, 88px);
    border-radius: clamp(18px, 3vw, 36px);
    background:
      radial-gradient(120% 80% at 20% 0%, var(--lid-hi), transparent 60%),
      var(--lid);
    box-shadow: inset 0 0 0 2px #465167, 0 30px 60px -30px #1d2230;
  }

  /* Die-cut sticker look: white border plus a thin shadow where it lifts */
  .slab,
  .sticker {
    rotate: var(--tilt);
    filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.25)) drop-shadow(0 8px 10px rgb(0 0 0 / 0.25));
    animation: slap 420ms cubic-bezier(0.2, 1.4, 0.4, 1) both;
    animation-delay: calc(var(--i) * 70ms);
  }

  @keyframes slap {
    from {
      opacity: 0;
      scale: 1.35;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  .name {
    display: inline-block;
    max-width: calc(100% - 16px);
    padding: 1rem 1.5rem 1.1rem;
    border: 6px solid var(--paper);
    border-radius: 22px;
    background: var(--sun);
  }

  h1 {
    margin: 0;
    font-family: "Bowlby One", sans-serif;
    font-weight: 400;
    font-size: clamp(1.9rem, 9vw, 6.5rem);
    line-height: 0.95;
    letter-spacing: -0.01em;
    color: var(--text);
  }

  .name p {
    margin: 0.4rem 0 0;
    font-weight: 700;
  }

  .stickers {
    list-style: none;
    margin: clamp(28px, 4vw, 48px) 0 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: clamp(14px, 2.4vw, 32px);
  }

  .sticker {
    display: grid;
    place-items: center;
    padding: 7px;
    border: 0;
    border-radius: 28%;
    background: var(--paper);
    font: inherit;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
    transition: rotate 200ms, translate 200ms;
  }

  .sticker img {
    display: block;
    width: var(--s);
    height: var(--s);
    border-radius: 23%;
  }

  .size-s { --s: clamp(64px, 11vw, 96px); }
  .size-m { --s: clamp(80px, 14vw, 128px); }
  .size-l { --s: clamp(96px, 17vw, 160px); }

  .sticker.type {
    padding: 6px;
    border-radius: 999px;
  }

  .word {
    display: block;
    max-width: 12ch;
    padding: 0.9rem 1.3rem;
    border-radius: 999px;
    background: var(--ink);
    font-family: "Bowlby One", sans-serif;
    font-size: clamp(1rem, 2vw, 1.35rem);
    line-height: 1.05;
    text-align: center;
  }

  .slogan {
    width: calc(var(--s) + 14px);
    height: calc(var(--s) + 14px);
    border-radius: 50%;
    background: radial-gradient(circle, #ff5a4e 0 62%, var(--paper) 62.5%);
    padding: 0;
  }

  .slogan span {
    color: var(--paper);
    font-family: "Bowlby One", sans-serif;
    font-size: clamp(0.8rem, 1.6vw, 1.05rem);
    line-height: 1.05;
    text-align: center;
  }

  .sticker:hover {
    rotate: 0deg;
    translate: 0 -3px;
  }

  .sticker:focus-visible {
    outline: 3px solid var(--sun);
    outline-offset: 5px;
  }

  .below {
    max-width: 1200px;
    margin: 0 auto;
    padding: 3rem clamp(16px, 4vw, 64px) 5rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
    gap: 3rem;
  }

  .below h2 {
    margin: 0 0 0.75rem;
    font-family: "Bowlby One", sans-serif;
    font-weight: 400;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    line-height: 1.05;
  }

  .below p {
    max-width: 52ch;
    margin: 0;
    color: var(--muted);
  }

  .socials {
    list-style: none;
    margin: 1.25rem 0 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }

  .socials a {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.7rem 0;
    border-bottom: 2px solid #d3d7de;
    color: var(--text);
    text-decoration: none;
  }

  .socials a span {
    color: var(--muted);
    overflow-wrap: anywhere;
    text-align: right;
  }

  .socials a:hover strong {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }

  a:focus-visible,
  button:focus-visible {
    outline: 3px solid #5fb8ff;
    outline-offset: 3px;
  }

  dialog {
    margin: auto;
    width: min(440px, calc(100vw - 32px));
    padding: 0;
    border: 6px solid var(--paper);
    border-radius: 28px;
    background: var(--sun);
    color: var(--text);
    box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.5);
  }

  dialog[open] {
    animation: pop 220ms cubic-bezier(0.2, 1.3, 0.4, 1);
  }

  @keyframes pop {
    from {
      scale: 0.9;
      opacity: 0;
    }
  }

  dialog::backdrop {
    background: rgb(29 34 48 / 0.6);
  }

  .sheet {
    padding: 1.75rem;
  }

  .sheet img {
    display: block;
    border-radius: 22%;
    border: 5px solid var(--paper);
  }

  .cat {
    margin: 1rem 0 0;
    font-weight: 700;
  }

  .sheet h2 {
    margin: 0 0 0.5rem;
    font-family: "Bowlby One", sans-serif;
    font-weight: 400;
    font-size: 2rem;
    line-height: 1;
  }

  .sheet p {
    margin: 0.4rem 0 0;
  }

  .tech {
    font-size: 0.9375rem;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1.25rem;
  }

  .actions a {
    padding: 0.6rem 1rem;
    border-radius: 999px;
    background: var(--text);
    color: var(--paper);
    font-weight: 700;
    text-decoration: none;
  }

  .actions a:hover {
    background: #000;
  }

  .close {
    margin-top: 1rem;
    padding: 0.4rem 0;
    border: 0;
    background: none;
    font: inherit;
    font-weight: 700;
    text-decoration: underline;
    cursor: pointer;
    color: var(--text);
  }

  @media (prefers-reduced-motion: reduce) {
    .slab,
    .sticker,
    dialog[open] {
      animation: none;
    }
    .sticker {
      transition: none;
    }
  }
</style>
