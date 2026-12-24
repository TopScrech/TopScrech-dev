<script lang="ts">
  import { tick, onDestroy } from "svelte";
  import { apps } from "$lib/data/apps";
  import type { App } from "$lib/data/app";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  type Message = { id: number; mine: boolean; text: string; apps?: App[]; contacts?: boolean };
  let nextId = 2;
  let messages = $state<Message[]>([
    { id: 0, mine: false, text: "Hey, I'm Sergei. I make apps for iPhone, iPad and Mac" },
    { id: 1, mine: false, text: "What would you like to know?" }
  ]);
  let typing = $state(false);
  let draft = $state("");
  let log: HTMLDivElement;
  let timer: ReturnType<typeof setTimeout>;
  onDestroy(() => clearTimeout(timer));

  const named = (...names: string[]) => apps.filter((a) => names.includes(a.name));
  const mac = apps.filter((a) => /mac/i.test(a.description));
  const open = apps.filter((a) => a.downloads.github);
  const topics: { ask: string; reply: Omit<Message, "id" | "mine"> }[] = [
    { ask: "What's good for my Mac?", reply: { text: "These keep an eye on your Mac, or make Finder nicer", apps: mac } },
    { ask: "I run servers", reply: { text: "Then these are for you", apps: named("Bisquit.Host", "MC Stats", "CI/CD") } },
    { ask: "Is any of it open source?", reply: { text: `Yes, ${open.length} of ${apps.length} apps have their code on GitHub`, apps: open } },
    { ask: "Show me everything", reply: { text: "Here's the whole lot", apps } },
    { ask: "Can we work together?", reply: { text: "Sure, I'm available for any kind of collaboration. Pick whichever you check most often", contacts: true } }
  ];

  const answer = (question: string): Omit<Message, "id" | "mine"> => {
    const topic = topics.find((t) => t.ask === question);
    if (topic) return topic.reply;
    const q = question.toLowerCase();
    if (/hire|work|contact|email|telegram|collab|job/.test(q)) return topics[4].reply;
    const words = q.split(/[^a-z0-9/]+/).filter((w) => w.length > 2 && !["the", "for", "you", "and", "app", "apps", "have", "with", "what", "any", "your", "does", "are", "can", "mode", "that"].includes(w));
    const found = apps.filter((a) => {
      const text = [a.name, a.description, a.category, ...a.technologies].join(" ").toLowerCase();
      return words.some((w) => text.includes(w));
    });
    if (found.length) return { text: found.length === 1 ? "This one, I think" : "These sound right", apps: found };
    return { text: "I can only answer about my apps here. Try battery, Minecraft or widgets, or write to me directly", contacts: true };
  };

  const toEnd = async (behavior: ScrollBehavior = "smooth") => {
    await tick();
    const last = log.lastElementChild as HTMLElement | null;
    if (last) log.scrollTo({ top: last.offsetTop - 90, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : behavior });
  };
  const send = (text: string) => {
    const question = text.trim();
    if (!question || typing) return;
    messages.push({ id: nextId++, mine: true, text: question });
    draft = "";
    typing = true;
    toEnd();
    timer = setTimeout(() => {
      typing = false;
      messages.push({ id: nextId++, mine: false, ...answer(question) });
      toEnd();
    }, 750);
  };
</script>

<svelte:head>
  <title>Chat with TopScrech</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
  <header>
    <img src="/sergei.webp" alt="" width="52" height="52" />
    <div>
      <h1>TopScrech</h1>
      <p>Scripted replies. The real Sergei is on <a href="https://t.me/TopScrech">Telegram</a></p>
    </div>
  </header>

  <div class="log" bind:this={log} role="log" aria-label="Conversation">
    {#each messages as m (m.id)}
      <div class="turn" class:mine={m.mine}>
        <p class="says">{m.text}</p>
        {#if m.apps}
          <ul class="attached">
            {#each m.apps as app (app.name)}
              <li>
                {#if iconUrl(app)}<img src={iconUrl(app)} alt="" width="64" height="64" />{:else}<span class="mono" aria-hidden="true">{initials(app)}</span>{/if}
                <div>
                  <h2>{app.name}</h2>
                  <p>{app.description}</p>
                  <p class="links">{#each appLinks(app) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}</p>
                </div>
              </li>
            {/each}
          </ul>
        {/if}
        {#if m.contacts}
          <ul class="contacts">{#each socials as s (s.label)}<li><a href={s.href}>{s.label}<span>{s.handle}</span></a></li>{/each}</ul>
        {/if}
      </div>
    {/each}
    {#if typing}<div class="turn"><p class="says dots" aria-label="Typing"><i></i><i></i><i></i></p></div>{/if}
  </div>

  <div class="composer">
    <div class="asks" role="group" aria-label="Suggested questions">
      {#each topics as t (t.ask)}<button type="button" disabled={typing} onclick={() => send(t.ask)}>{t.ask}</button>{/each}
    </div>
    <form onsubmit={(e) => { e.preventDefault(); send(draft); }}>
      <input bind:value={draft} aria-label="Message" placeholder="Ask about an app" autocomplete="off" />
      <button disabled={!draft.trim() || typing}>Send</button>
    </form>
  </div>
</div>

<style>
  h1, h2 { font-family: inherit; }
  .page { height: 100dvh; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto; background: #d8d0ff; color: #1d1147; font-family: ui-rounded, "SF Pro Rounded", system-ui, sans-serif; }
  header { display: flex; align-items: center; gap: 14px; padding: 14px clamp(16px, 5vw, 72px); }
  header img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; }
  h1 { font-size: 1.3rem; font-weight: 800; line-height: 1.2; }
  header a { text-decoration: underline; text-underline-offset: 3px; }
  .log { position: relative; overflow-y: auto; padding: 20px clamp(16px, 5vw, 72px) 40px; display: flex; flex-direction: column; gap: 12px; }
  .turn { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; transform-origin: 0 100%; animation: arrive 0.3s cubic-bezier(0.3, 1.4, 0.5, 1); }
  .turn.mine { align-items: flex-end; transform-origin: 100% 100%; }
  @keyframes arrive { from { scale: 0.85; opacity: 0; } }
  .says { max-width: min(20ch, 92%); padding: 0.42em 0.72em 0.48em; border-radius: 0.8em 0.8em 0.8em 0.18em; background: #fff; font-size: clamp(1.7rem, 4.6vw, 3.6rem); line-height: 1.1; font-weight: 700; letter-spacing: -0.02em; text-wrap: balance; }
  .mine .says { background: #4a22e0; color: #fff; border-radius: 0.8em 0.8em 0.18em 0.8em; }
  .dots { display: flex; gap: 0.2em; padding-block: 0.8em; }
  .dots i { width: 0.3em; height: 0.3em; border-radius: 50%; background: #8d7cd6; animation: blink 0.9s infinite alternate; }
  .dots i:nth-child(2) { animation-delay: 0.2s; }
  .dots i:nth-child(3) { animation-delay: 0.4s; }
  @keyframes blink { to { opacity: 0.25; } }
  .attached { width: 100%; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 10px; }
  .attached li { display: flex; gap: 14px; padding: 16px; border-radius: 26px; background: #fff; }
  .attached img, .mono { flex: none; width: 64px; height: 64px; }
  .mono { display: grid; place-items: center; border-radius: 16px; background: #ffd84d; font-size: 1.5rem; font-weight: 800; }
  h2 { font-size: 1.2rem; font-weight: 800; line-height: 1.2; }
  .attached p { line-height: 1.35; }
  .links { display: flex; flex-wrap: wrap; gap: 0 14px; }
  .links a { padding: 6px 0; color: #4a22e0; font-weight: 700; }
  .links a:hover { text-decoration: underline; }
  .contacts { display: flex; flex-wrap: wrap; gap: 10px; }
  .contacts a { display: grid; padding: 14px 22px; border-radius: 24px; background: #ffd84d; font-weight: 800; font-size: 1.15rem; }
  .contacts a:hover { background: #fff; }
  .contacts span { font-weight: 500; font-size: 1rem; }
  .composer { padding: 12px clamp(16px, 5vw, 72px) max(16px, env(safe-area-inset-bottom)); background: #c5b9ff; }
  .asks { display: flex; gap: 8px; overflow-x: auto; margin: 0 calc(-1 * clamp(16px, 5vw, 72px)); padding: 3px clamp(16px, 5vw, 72px) 12px; scrollbar-width: none; }
  .asks button { flex: none; padding: 11px 18px; border-radius: 99px; background: #1d1147; color: #fff; font-weight: 700; cursor: pointer; }
  .asks button:hover { background: #4a22e0; }
  form { display: flex; gap: 8px; }
  input { flex: 1; min-width: 0; padding: 12px 20px; border-radius: 99px; background: #fff; font-size: 1.1rem; }
  input::placeholder { color: #665a94; }
  form button { padding: 0 24px; border-radius: 99px; background: #4a22e0; color: #fff; font-weight: 800; cursor: pointer; }
  form button:disabled { background: #9d8ee0; cursor: default; }
  :is(input, button, a):focus-visible { outline: 3px solid #1d1147; border-radius: 99px; }
  @media (prefers-reduced-motion: reduce) { .turn, .dots i { animation: none; } }
</style>
