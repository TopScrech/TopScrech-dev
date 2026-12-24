<script lang="ts">
  import { apps } from "$lib/data/apps";
  import { appLinks, socials } from "$lib/redesign/links";

  type Scene = { says: string; bg: string; span: number; kind: string };
  const scenes: Record<string, Scene> = {
    FanControl: { says: "Is it hot in here or is it just my chip?", bg: "#ff7a3d", span: 5, kind: "mac" },
    "Bisquit.Host": { says: "Who restarted me at 3 AM?", bg: "#38b6ff", span: 4, kind: "server" },
    "Device Specs": { says: "What am I even made of?", bg: "#ffe14a", span: 3, kind: "phone" },
    "MC Stats": { says: "Hello? Anyone online?", bg: "#7ddc5a", span: 5, kind: "cube" },
    "CI/CD": { says: "Please be green, please be green", bg: "#ff8ac2", span: 5, kind: "gear" },
    "Folder Preview": { says: "Don't open me! Just have a look", bg: "#ffe14a", span: 7, kind: "folder" },
    "Focus Mode for YouTube": { says: "One more Short and then I'll work, I promise", bg: "#ff5a52", span: 7, kind: "video" },
    "Disk Usage Widgets": { says: "I couldn't eat another file", bg: "#38b6ff", span: 5, kind: "disk" },
    "Pro Battery": { says: "Tell them... I was... at one percent", bg: "#7ddc5a", span: 4, kind: "battery" },
    "Ram Usage": { says: "How many tabs?!", bg: "#ff7a3d", span: 4, kind: "ram" },
    DickPic: { says: "Nobody scroll left!", bg: "#ff8ac2", span: 4, kind: "photo" }
  };
  // The same inks after dark
  const night: Record<string, string> = {
    "#ff7a3d": "#a8431b",
    "#38b6ff": "#1a5c96",
    "#ffe14a": "#5a42a6",
    "#7ddc5a": "#2b7540",
    "#ff8ac2": "#9c3073",
    "#ff5a52": "#a32a34"
  };
  const panels = apps.map((app) => ({ app, scene: scenes[app.name] ?? { says: "I'm new here!", bg: "#ffe14a", span: 12, kind: "phone" } }));
  // Panels that touch a neighbour get a slanted edge on that side
  let used = 7;
  const edges = panels.map(({ scene }) => {
    const start = used % 12;
    used += scene.span;
    return { l: start !== 0, r: used % 12 !== 0 };
  });
</script>

<svelte:head>
  <title>TopScrech</title>
  <meta name="description" content="Apps by Sergei Saliukov, iOS developer building open-source apps, libraries and more" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@700&display=swap" />
</svelte:head>

{#snippet face(x: number, y: number, mood: string)}
  <g transform="translate({x} {y})">
    <circle cx="-15" r="10" fill="#fff" /><circle cx="15" r="10" fill="#fff" />
    {#if mood === "dizzy"}
      <path d="M-20-5l10 10m0-10l-10 10M10-5l10 10m0-10l-10 10" />
    {:else}
      <circle cx="-13" cy="2" r="4" fill="#111" stroke="none" /><circle cx="17" cy="2" r="4" fill="#111" stroke="none" />
    {/if}
    {#if mood === "shout"}<path d="M-13 18Q0 12 13 18Q10 38 0 38T-13 18Z" fill="#8c1420" />
    {:else if mood === "smile"}<path d="M-12 18Q0 32 12 18" />
    {:else if mood === "full"}<circle cx="0" cy="22" r="5" fill="#8c1420" /><path d="M-32 14q-8 8 2 14M32 14q8 8-2 14" />
    {:else}<path d="M-12 25q6-8 12 0t12 0" />{/if}
  </g>
{/snippet}

{#snippet hero(kind: string)}
  <svg viewBox="0 0 220 170" aria-hidden="true" fill="none" stroke="#111" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    {#if kind === "mac"}
      <path d="M62 19q-7-4 0-8t0-8M110 19q-7-4 0-8t0-8M158 19q-7-4 0-8t0-8" stroke-width="4" />
      <!-- Lid: aluminium shell, black bezel, screen, camera notch -->
      <rect x="40" y="27" width="140" height="92" rx="11" fill="#d9dee6" />
      <rect x="46" y="33" width="128" height="84" rx="6" fill="#111" stroke="none" /><rect x="51" y="38" width="118" height="74" rx="3" fill="#ffd9c2" stroke="none" />
      <path d="M95 36h30v5q0 5-5 5h-20q-5 0-5-5Z" fill="#111" stroke="none" />
      {@render face(110, 69, "worry")}<path d="M155 50q-9 14 0 17t0-17" fill="#38b6ff" stroke-width="4" />
      <!-- Deck: keyboard, trackpad, front edge with the thumb cut-out -->
      <path d="M40 119h140l24 33H16Z" fill="#d9dee6" /><path d="M54 124h112l9 13H45Z" fill="#111" stroke="none" /><path d="M56 128h108M53 133h114" stroke="#aab3c0" stroke-width="2.5" stroke-dasharray="6 3" stroke-linecap="butt" />
      <path d="M89 141h42l3 9H86Z" fill="#bcc4d0" stroke-width="2.5" />
      <path d="M16 152h188v4q0 8-9 8H25q-9 0-9-8Z" fill="#aab3c0" /><path d="M95 153h30q-2 5-7 5h-16q-5 0-7-5Z" fill="#111" stroke="none" />
    {:else if kind === "server"}
      <rect x="55" y="12" width="110" height="144" rx="7" fill="#5a6478" /><path d="M55 48h110M55 122h110" /><circle cx="74" cy="30" r="5" fill="#7ddc5a" /><circle cx="92" cy="30" r="5" fill="#ffe14a" /><path d="M118 30h32M74 139h76" />
      {@render face(110, 74, "shout")}
    {:else if kind === "phone"}
      <rect x="66" y="8" width="88" height="152" rx="17" fill="#fff" /><path d="M98 21h24" />{@render face(110, 72, "smile")}<circle cx="166" cy="118" r="25" fill="#bdeaff" /><path d="M184 137l22 22" stroke-width="10" />
    {:else if kind === "cube"}
      <path d="M110 10l72 34v80l-72 38-72-38V44Z" fill="#a8744a" /><path d="M110 10l72 34-72 36-72-36Z" fill="#3fa337" /><path d="M110 80v82" /><path d="M38 60l12 12 12-4 14 16 14-6 20 14 20-14 14 6 14-16 12 4 12-12" fill="none" stroke="#3fa337" stroke-width="9" />
      {@render face(110, 106, "smile")}
    {:else if kind === "gear"}
      <circle cx="110" cy="84" r="66" stroke-width="22" stroke-dasharray="26 25.8" stroke-linecap="butt" /><circle cx="110" cy="84" r="58" fill="#fff" />{@render face(110, 74, "worry")}<path d="M50 150l-22 14M170 150l22 14" />
    {:else if kind === "folder"}
      <path d="M22 146V38q0-8 8-8h46l16 16h98q8 0 8 8v92Z" fill="#38b6ff" /><path d="M64 110V14h78l18 18v78Z" fill="#fff" /><path d="M142 14v18h18M80 34h42M80 50h62" /><path d="M14 72h192l-9 76q-1 8-9 8H32q-8 0-9-8Z" fill="#7fd0ff" />{@render face(110, 100, "shout")}
    {:else if kind === "video"}
      <rect x="24" y="26" width="172" height="116" rx="26" fill="#fff" />{@render face(110, 66, "smile")}<path d="M50 160h120" /><circle cx="86" cy="160" r="6" fill="#ff5a52" />
    {:else if kind === "disk"}
      <!-- An open hard drive: case, screws, platter, label, read arm -->
      <rect x="46" y="4" width="128" height="162" rx="11" fill="#8f99a8" />
      {#each [[57, 15], [163, 15], [57, 155], [163, 155]] as [x, y] (`${x} ${y}`)}<circle cx={x} cy={y} r="3" fill="#111" stroke="none" />{/each}
      <circle cx="110" cy="66" r="53" fill="#f3f5f8" /><circle cx="110" cy="66" r="45" stroke="#c3cad5" stroke-width="3" />
      {@render face(110, 58, "full")}
      <rect x="64" y="130" width="46" height="24" fill="#fff" stroke-width="4" /><path d="M72 138h30M72 146h18" stroke-width="3" />
      <path d="M137 146L126 100l7-2L153 138Z" fill="#ffc930" stroke-width="4" /><circle cx="145" cy="141" r="11" fill="#dfe4ea" stroke-width="4" /><circle cx="145" cy="141" r="2.5" fill="#111" stroke="none" />
    {:else if kind === "battery"}
      <g transform="rotate(-8 110 85)"><rect x="24" y="46" width="160" height="84" rx="14" fill="#fff" /><path d="M192 74v28" stroke-width="13" /><rect x="34" y="56" width="16" height="64" fill="#ff5a52" stroke="none" />{@render face(116, 80, "dizzy")}</g>
    {:else if kind === "ram"}
      <path d="M14 40h192v100H121v-12H99v12H14Z" fill="#2f9e58" />
      {#each [22, 35, 48, 61, 74, 129, 142, 155, 168, 181] as x (x)}<rect {x} y="116" width="13" height="24" fill="#ffc930" stroke-width="3.5" />{/each}{@render face(110, 72, "shout")}<rect x="28" y="56" width="34" height="42" fill="#111" /><rect x="158" y="56" width="34" height="42" fill="#111" />
    {:else}
      <g transform="rotate(5 110 85)"><rect x="46" y="10" width="128" height="148" fill="#fff" /><rect x="58" y="22" width="104" height="98" fill="#8fd6ff" /><ellipse cx="110" cy="73" rx="37" ry="41" fill="#ffd0a8" />
        <!-- He is peeking out from under the tape -->
        {#each [93, 127] as x (x)}<circle cx={x} cy="61" r="17" fill="#fff" stroke-width="4" /><circle cx={x} cy="71" r="5" fill="#111" stroke="none" />{/each}
        <path d="M98 87Q110 82 122 87Q119 104 110 104T98 87Z" fill="#8c1420" stroke-width="4" />
        <g transform="rotate(-4 110 58)" stroke-width="4"><path d="M64 51h92l-4 3.5 4 3.5-4 3.5 4 3.5H64l4-3.5-4-3.5 4-3.5Z" fill="#c3c9d4" /><path d="M78 56h16M124 60h18" stroke="#fff" stroke-width="2.5" /></g></g>
    {/if}
  </svg>
{/snippet}

<div class="page comic">
  <main class="sheet">
    <header class="panel r" style="--span: 7">
      <div class="ink title">
        <p class="caption">Meanwhile, at Sergei Saliukov's desk</p>
        <h1>TopScrech Comics</h1>
        <p class="caption low">{apps.length} apps to the rescue of troubled devices</p>
      </div>
    </header>

    {#each panels as { app, scene }, i (app.name)}
      <article class="panel" class:l={edges[i].l} class:r={edges[i].r} style="--day: {scene.bg}; --night: {night[scene.bg]}; --span: {scene.span}">
        <div class="ink">
          <p class="balloon">
            {scene.says}
            <svg viewBox="0 0 34 28" aria-hidden="true"><path d="M5 0Q8 14 3 25Q20 18 29 0" /></svg>
          </p>
          {@render hero(scene.kind)}
          <div class="caption foot">
            <h2>{app.name}</h2>
            <p>{app.description}</p>
            <p class="links">{#each appLinks(app) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}</p>
          </div>
        </div>
      </article>
    {/each}

    <footer class="panel" style="--day: #38b6ff; --night: {night["#38b6ff"]}; --span: 12">
      <div class="ink end">
        <h2>To be continued with you</h2>
        <div class="caption">
          <p>Sergei as a Service is available for any kind of collaboration</p>
          <p class="links">{#each socials as s (s.label)}<a href={s.href}>{s.label}</a>{/each}</p>
        </div>
      </div>
    </footer>
  </main>
</div>

<style>
  h1, h2 { font-family: "Bangers", cursive; font-weight: 400; letter-spacing: 0.02em; }
  .page { --slant: 34px; --paper: #fff; --box: #fff; --text: #111; --line: #111; --dot: rgb(255 255 255 / 0.5); --link: #0b4fc4; --link-hover: #c4001d; --title: #ff3b30; --ray-a: #ffe14a; --ray-b: #ffc21a; color-scheme: light dark; min-height: 100vh; background: var(--paper); color: var(--text); font-family: "Comic Neue", cursive; font-weight: 700; font-size: 1.05rem; line-height: 1.3; }
  .sheet { max-width: 1240px; margin: 0 auto; padding: clamp(12px, 2vw, 28px); display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px; }
  .panel { --tl: 0px; --br: 100%; grid-column: span var(--span); padding: 5px; background: var(--line); clip-path: polygon(var(--tl) 0, 100% 0, var(--br) 100%, 0 100%); min-height: 410px; display: flex; }
  .panel.l { --tl: var(--slant); margin-left: calc(-1 * var(--slant)); }
  .panel.r { --br: calc(100% - var(--slant)); }
  .ink { flex: 1; min-width: 0; display: flex; flex-direction: column; padding: 18px 24px; clip-path: polygon(var(--tl) 0, 100% 0, var(--br) 100%, 0 100%); background: radial-gradient(circle, var(--dot) 2.6px, transparent 3px) 0 0 / 11px 11px, var(--day); }
  .panel.l .ink { padding-left: 42px; }
  .panel.r .ink { padding-right: 46px; }
  .ink > svg { flex: 1; min-height: 150px; width: 100%; max-height: 210px; margin: 30px 0 10px; }
  .balloon { position: relative; align-self: center; max-width: 27ch; padding: 14px 28px 15px; border: 4px solid var(--line); border-radius: 50%; background: var(--box); text-align: center; text-wrap: balance; font-size: 1.15rem; line-height: 1.15; }
  /* Overlaps the border so the outline opens into the tail */
  .balloon svg { position: absolute; left: 50%; top: calc(100% - 1px); width: 34px; height: 28px; overflow: visible; fill: var(--box); stroke: var(--line); stroke-width: 4; stroke-linejoin: round; }
  .caption { align-self: flex-start; background: var(--box); border: 4px solid var(--line); padding: 8px 14px; }
  .foot { align-self: stretch; margin-top: auto; }
  .foot h2 { font-size: 1.9rem; line-height: 1; }
  .links { display: flex; flex-wrap: wrap; gap: 0 16px; }
  .links a { padding: 5px 0; color: var(--link); text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 3px; }
  .links a:hover { color: var(--link-hover); }
  .title { justify-content: space-between; background: repeating-conic-gradient(from 0deg at 50% 60%, var(--ray-a) 0 7.5deg, var(--ray-b) 7.5deg 15deg); }
  h1 { font-size: clamp(4rem, 10.5vw, 8.4rem); line-height: 0.86; color: var(--title); -webkit-text-stroke: 10px #111; paint-order: stroke fill; rotate: -4deg; }
  .low { align-self: flex-end; }
  footer.panel { min-height: 0; }
  .end { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding: 36px; }
  .end h2 { font-size: clamp(2.6rem, 6vw, 5rem); line-height: 0.95; color: #fff; -webkit-text-stroke: 8px #111; paint-order: stroke fill; }
  /* Night edition */
  @media (prefers-color-scheme: dark) {
    .page { --paper: #12101c; --box: #1c1930; --text: #f6efdc; --line: #f6efdc; --dot: rgb(255 255 255 / 0.1); --link: #8fd0ff; --link-hover: #ffe14a; --title: #ffe14a; --ray-a: #4a3594; --ray-b: #382674; }
    .panel { --day: var(--night) !important; }
    :global(body:has(.comic)) { background: #12101c; }
  }
  @media (max-width: 960px) {
    .panel, .panel.l, .panel.r { --tl: 0px; --br: 100%; grid-column: 1 / -1; margin-left: 0; min-height: 360px; }
    .panel .ink, .panel.l .ink, .panel.r .ink { padding: 18px; }
  }
</style>
