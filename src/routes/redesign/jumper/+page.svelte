<script lang="ts">
  import { apps } from "$lib/data/apps";
  import type { App } from "$lib/data/app";
  import { appLinks, iconUrl, initials, socials } from "$lib/redesign/links";

  const yarn = { ".": "#17543c", w: "#f8efdc", r: "#cf2f2f", y: "#eeb53b", d: "#0e3b2a" } as Record<string, string>;

  const glyphs: Record<string, string[]> = {
    T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
    O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
    S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
    C: [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
    R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
    E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
    H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
    M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"]
  };
  const lettering = (text: string) =>
    Array.from({ length: 7 }, (_, y) => [...text].map((c) => (glyphs[c] ?? glyphs.O)[y]).join("."));

  const COLS = 65;
  // Repeating motifs for the bands above and below the name
  const motifs = {
    zig: ["w...w...", ".w.w.w.w", "..w...w."],
    hearts: [".rr.rr..", "rrrrrrr.", "rrrrrrr.", ".rrrrr..", "..rrr...", "...r...."],
    snow: ["...w....", ".w.w.w..", "..www...", "wwwwwww.", "..www...", ".w.w.w..", "...w...."]
  };
  const band = (motif: string[]) => motif.map((row) => Array.from({ length: COLS }, (_, x) => yarn[row[x % row.length]]));
  const plain = (n: number, c = ".") => Array.from({ length: n }, () => Array<string>(COLS).fill(yarn[c]));

  const hero = () => {
    const name = lettering("TOPSCRECH").map((row) => {
      const pad = Math.floor((COLS - row.length) / 2);
      return Array.from({ length: COLS }, (_, x) => yarn[row[x - pad] === "#" ? "w" : "."]);
    });
    return [...plain(1, "r"), ...plain(1, "w"), ...plain(1), ...band(motifs.snow), ...plain(1), ...plain(1, "y"), ...plain(2), ...name, ...plain(2), ...plain(1, "y"), ...plain(1), ...band(motifs.hearts), ...plain(1), ...band(motifs.zig), ...plain(1, "w"), ...plain(1, "r")];
  };

  const RATIO = 0.82;
  // Draws one row of V-shaped stitches
  const stitchRow = (ctx: CanvasRenderingContext2D, row: string[], y: number, w: number) => {
    const h = w * RATIO;
    row.forEach((color, x) => {
      const cx = (x + 0.5) * w;
      const cy = (y + 0.5) * h;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(cx + side * w * 0.24, cy);
        ctx.rotate(side * 0.5);
        ctx.beginPath();
        ctx.ellipse(0, 0, w * 0.235, h * 0.72, 0, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "rgb(0 0 0 / 0.22)";
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(-w * 0.06, 0, w * 0.05, h * 0.42, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgb(255 255 255 / 0.2)";
        ctx.fill();
        ctx.restore();
      }
    });
  };
  const prepare = (canvas: HTMLCanvasElement, rows: number, cols: number, w: number) => {
    canvas.width = cols * w;
    canvas.height = Math.round(rows * w * RATIO);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = yarn.d;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return ctx;
  };

  const knitHero = (canvas: HTMLCanvasElement) => {
    const grid = hero();
    const ctx = prepare(canvas, grid.length, COLS, 36);
    let row = 0;
    let frame = 0;
    const start = performance.now();
    // Tied to the clock so a slow device still finishes in about 0.7s
    const knit = () => {
      const due = Math.min(grid.length, Math.ceil(((performance.now() - start) / 700) * grid.length) + 1);
      for (; row < due; row++) stitchRow(ctx, grid[row], row, 36);
      if (row < grid.length) frame = requestAnimationFrame(knit);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) grid.forEach((r, y) => stitchRow(ctx, r, y, 36));
    else knit();
    return { destroy: () => cancelAnimationFrame(frame) };
  };

  const N = 34;
  const ROWS = Math.round(N / RATIO);
  const knitPatch = (canvas: HTMLCanvasElement, app: App) => {
    const ctx = prepare(canvas, ROWS, N, 14);
    const draw = (color: (x: number, y: number) => string) => {
      for (let y = 0; y < ROWS; y++) stitchRow(ctx, Array.from({ length: N }, (_, x) => color(x, y)), y, 14);
    };
    const url = iconUrl(app);
    if (url) {
      const img = new Image();
      img.onload = () => {
        const small = document.createElement("canvas");
        small.width = N;
        small.height = ROWS;
        const s = small.getContext("2d", { willReadFrequently: true })!;
        s.fillStyle = yarn.w;
        s.fillRect(0, 0, N, ROWS);
        s.imageSmoothingQuality = "high";
        s.drawImage(img, 2, 2, N - 4, ROWS - 4);
        const p = s.getImageData(0, 0, N, ROWS).data;
        draw((x, y) => {
          const i = (y * N + x) * 4;
          return `rgb(${p[i]} ${p[i + 1]} ${p[i + 2]})`;
        });
      };
      img.src = url;
    } else {
      const text = lettering(initials(app));
      const left = Math.floor((N - text[0].length * 2) / 2);
      const topRow = Math.floor((ROWS - 14) / 2);
      draw((x, y) => {
        const edge = x < 2 || y < 2 || x >= N - 2 || y >= ROWS - 2;
        if (edge) return yarn.w;
        return text[Math.floor((y - topRow) / 2)]?.[Math.floor((x - left) / 2)] === "#" ? yarn.w : yarn.r;
      });
    }
  };
</script>

<svelte:head>
  <title>Knitted by TopScrech</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Delius&family=Delius+Swash+Caps&display=swap" />
</svelte:head>

<div class="page">
  <header>
    <h1><span class="sr-only">TopScrech</span><canvas use:knitHero aria-hidden="true"></canvas></h1>
    <p class="tag big">Handmade by Sergei Saliukov, iOS developer. {apps.length} apps, each one knitted from Swift and a few good frameworks</p>
  </header>

  <main>
    <ul class="apps">
      {#each apps as app (app.name)}
        <li>
          <canvas use:knitPatch={app} aria-hidden="true"></canvas>
          <div class="tag">
            <h2>{app.name}</h2>
            <p>{app.description}</p>
            <p class="made">Made with {app.technologies.join(", ")}</p>
            <p class="links">{#each appLinks(app) as link (link.kind)}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>{/each}</p>
          </div>
        </li>
      {/each}
    </ul>
  </main>

  <footer>
    <div class="tag care">
      <h2>Sergei as a Service</h2>
      <p>Knits to order. Available for any kind of collaboration</p>
      <p class="links">{#each socials as s (s.label)}<a href={s.href}>{s.label}</a>{/each}</p>
    </div>
  </footer>
</div>

<style>
  h1, h2 { font-family: "Delius Swash Caps", cursive; font-weight: 400; }
  .page {
    min-height: 100vh; overflow-x: clip; color: #2c2118; font-family: "Delius", cursive; font-size: 1.05rem;
    background: #17543c url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='18'%3E%3Crect width='22' height='18' fill='%230e3b2a'/%3E%3Cg fill='%2317543c' stroke='%230f4230'%3E%3Cellipse cx='5.7' cy='9' rx='5' ry='12' transform='rotate(-28 5.7 9)'/%3E%3Cellipse cx='16.3' cy='9' rx='5' ry='12' transform='rotate(28 16.3 9)'/%3E%3C/g%3E%3C/svg%3E");
  }
  h1 canvas { width: 100%; height: auto; }
  .tag { position: relative; background: #f8efdc; padding: 16px 20px; box-shadow: 0 2px 5px rgb(0 0 0 / 0.4); }
  /* Two stitches hold each label on */
  .tag::before, .tag::after { content: ""; position: absolute; top: 12px; bottom: 12px; width: 0; border-left: 3px dashed #cf2f2f; }
  .tag::before { left: 6px; }
  .tag::after { right: 6px; }
  .big { width: min(620px, calc(100% - 32px)); margin: 40px auto 0; text-align: center; font-size: 1.25rem; padding: 20px 32px; }
  .apps { max-width: 1240px; margin: 0 auto; padding: 72px 16px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 56px 44px; }
  li canvas { width: 78%; height: auto; margin: 0 auto; border-radius: 10px; box-shadow: 0 5px 12px rgb(0 0 0 / 0.45); }
  li .tag { margin-top: -18px; }
  h2 { font-size: 1.6rem; line-height: 1.15; }
  .tag p { margin-top: 5px; }
  .made { color: #6b5541; font-size: 0.95rem; }
  .links { display: flex; flex-wrap: wrap; gap: 2px 18px; }
  .links a { padding: 7px 0; color: #ab1f22; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
  .links a:hover { color: #17543c; }
  footer { padding: 0 16px 80px; }
  .care { width: min(520px, 100%); margin: 0 auto; text-align: center; padding: 28px; }
  .care .links { justify-content: center; }
</style>
