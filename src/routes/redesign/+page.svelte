<script lang="ts">
  import { redesigns } from "$lib/redesign/links";
</script>

<svelte:head>
  <title>Redesigns - TopScrech</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="min-h-screen bg-stone-100 px-5 py-12 text-stone-900">
  <div class="mx-auto max-w-2xl">
    <p class="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">TopScrech.dev</p>
    <h1 class="mt-2 text-4xl font-black">Redesign explorations</h1>
    <p class="mt-2 text-stone-600">Five directions for the homepage, all using the same app data. <a class="underline" href="/">Current design</a></p>

    <ol class="mt-8 divide-y divide-stone-300 border-y border-stone-300">
      {#each redesigns as design, i (design.slug)}
        <li>
          <a href="/redesign/{design.slug}" class="group flex items-baseline gap-4 py-4">
            <span class="font-mono text-sm text-stone-400">0{i + 1}</span>
            <span class="text-xl font-bold group-hover:underline">{design.name}</span>
            <span class="ml-auto text-right text-sm text-stone-500">{design.blurb}</span>
          </a>
        </li>
      {/each}
    </ol>
  </div>
</div>
