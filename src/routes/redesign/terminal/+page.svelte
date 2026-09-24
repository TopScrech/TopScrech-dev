<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
</script>

<svelte:head>
  <title>TopScrech ~ terminal</title>
</svelte:head>

<div class="term">
  <div class="window">
    <div class="titlebar">
      <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
      <span class="title">sergei@topscrech: ~</span>
    </div>

    <main class="body">
      <p class="line"><span class="prompt">~</span> whoami</p>
      <h1 class="name">Sergei Saliukov <span class="muted">aka</span> <span class="accent">TopScrech</span></h1>
      <p class="out">iOS developer building open-source apps, libraries &amp; more</p>

      <p class="line"><span class="prompt">~</span> cat saas.txt</p>
      <p class="out box">
        <span class="accent">SaaS</span>: Sergei as a Service<br />
        <span class="muted">status:</span> <span class="ok">● available</span> for any type of collaboration
      </p>

      <p class="line"><span class="prompt">~</span> ls -l apps/ <span class="muted">| {apps.length} items</span></p>
      <ul class="apps">
        {#each apps as app (app.name)}
          <li class="app">
            <span class="perm muted">drwxr-xr-x</span>
            <span class="cat">{app.category.toLowerCase().replace(/\s+/g, "-")}</span>
            <span class="app-name">{slug(app.name)}/</span>
            <span class="desc"># {app.description}</span>
            <span class="stack">
              {#each app.technologies.slice(0, 4) as tech (tech)}<span class="tag">{tech}</span>{/each}
            </span>
            <span class="links">
              {#each appLinks(app) as link (link.kind)}
                <a href={link.href} target="_blank" rel="noopener noreferrer">[{link.label.toLowerCase()}]</a>
              {/each}
            </span>
          </li>
        {/each}
      </ul>

      <p class="line"><span class="prompt">~</span> contact --all</p>
      <ul class="contacts">
        {#each socials as social (social.label)}
          <li>
            <span class="muted">{social.label.toLowerCase().padEnd(9, " ")}</span>
            <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{social.handle}</a>
          </li>
        {/each}
      </ul>

      <p class="line"><span class="prompt">~</span> <span class="cursor"></span></p>
    </main>
  </div>
</div>

<style>
  .term {
    --bg: #0b0f0c;
    --panel: #111712;
    --line: #1f2a21;
    --fg: #c9d6cb;
    --muted: #6b7d6e;
    --accent: #7cf29a;
    --warn: #f2c14e;
    --link: #8ab8ff;

    background:
      radial-gradient(ellipse at top, #13241a 0%, transparent 60%),
      var(--bg);
    color: var(--fg);
    font-family: "JetBrains Mono", ui-monospace, Menlo, monospace;
    font-size: 14px;
    line-height: 1.6;
    min-height: 100vh;
    padding: 2.5rem 1rem;
  }

  .window {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 12px;
    box-shadow: 0 30px 80px -20px #000c, 0 0 0 1px #0006;
    margin: 0 auto;
    max-width: 960px;
    overflow: hidden;
  }

  .titlebar {
    align-items: center;
    background: #0e130f;
    border-bottom: 1px solid var(--line);
    display: flex;
    gap: 8px;
    padding: 10px 14px;
  }

  .dot { border-radius: 50%; height: 12px; width: 12px; }
  .red { background: #ff5f57; }
  .yellow { background: #febc2e; }
  .green { background: #28c840; }

  .title {
    color: var(--muted);
    flex: 1;
    font-size: 12px;
    margin-right: 52px;
    text-align: center;
  }

  .body { padding: 1.5rem 1.5rem 2rem; }

  .line { color: var(--fg); margin-top: 1.5rem; }
  .line:first-child { margin-top: 0; }
  .prompt { color: var(--accent); }
  .prompt::after { color: var(--muted); content: " $"; }

  .name {
    font-family: inherit;
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin-top: 0.25rem;
  }

  .out { color: var(--fg); }
  .muted { color: var(--muted); }
  .accent { color: var(--accent); }
  .ok { color: var(--accent); }

  .box {
    border-left: 2px solid var(--warn);
    margin-top: 0.25rem;
    padding: 0.25rem 0 0.25rem 1rem;
  }

  .apps { margin-top: 0.25rem; }

  .app {
    border-radius: 6px;
    display: grid;
    gap: 0 1rem;
    grid-template-columns: auto 10rem 1fr;
    grid-template-areas:
      "perm cat name"
      ".    .   desc"
      ".    .   stack"
      ".    .   links";
    margin: 0 -0.5rem;
    padding: 0.5rem;
    transition: background 150ms ease;
  }

  .app:hover { background: #172019; }

  .perm { grid-area: perm; }
  .cat { color: var(--warn); grid-area: cat; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .app-name { color: var(--link); font-weight: 700; grid-area: name; }
  .desc { color: var(--muted); grid-area: desc; }
  .stack { display: flex; flex-wrap: wrap; gap: 0.5rem; grid-area: stack; }
  .tag { color: var(--fg); }
  .tag::before { color: var(--muted); content: "+"; }
  .links { display: flex; flex-wrap: wrap; gap: 0.75rem; grid-area: links; }

  a { color: var(--accent); text-decoration: none; }
  a:hover { background: var(--accent); color: var(--bg); }

  .contacts { margin-top: 0.25rem; white-space: pre; }

  .cursor {
    animation: blink 1s steps(1) infinite;
    background: var(--accent);
    display: inline-block;
    height: 1.1em;
    vertical-align: text-bottom;
    width: 0.6em;
  }

  @keyframes blink { 50% { opacity: 0; } }

  @media (max-width: 640px) {
    .term { font-size: 13px; padding: 1rem 0.5rem; }
    .body { padding: 1rem; }
    .app {
      grid-template-columns: 1fr;
      grid-template-areas: "name" "cat" "desc" "stack" "links";
    }
    .perm { display: none; }
    .contacts { white-space: normal; }
  }

  @media (prefers-reduced-motion: reduce) {
    .cursor { animation: none; }
  }
</style>
