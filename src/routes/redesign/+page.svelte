<script lang="ts">
  import { redesigns } from "$lib/redesign/links";
</script>

<svelte:head>
  <title>Redesigns - TopScrech</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="min-h-screen bg-stone-100 px-5 py-12 text-stone-900">
  <div class="mx-auto max-w-2xl">
    <p class="text-sm font-bold text-stone-500">TopScrech.dev</p>
    <h1 class="mt-2 text-4xl font-black">Redesign explorations</h1>
    <p class="mt-2 text-stone-600">
      {redesigns.length} directions for the homepage, all using the same app data
      <a class="underline" href="/">Current design</a>
    </p>

    {#each redesigns as design (design.slug)}
      <section class="mt-10">
        <a href="/redesign/{design.slug}" class="group flex items-baseline gap-4">
          <h2 class="text-2xl font-black group-hover:underline" style="font-family: inherit">{design.name}</h2>
          <span class="ml-auto text-right text-sm text-stone-500">{design.blurb}</span>
        </a>
        {#if design.variants.length}
          <ul class="mt-3 divide-y divide-stone-300 border-y border-stone-300">
            {#each design.variants as variant (variant.slug)}
              <li>
                <a href="/redesign/{design.slug}/{variant.slug}" class="group flex items-baseline gap-4 py-3">
                  <span class="font-bold group-hover:underline">{variant.name}</span>
                  <span class="ml-auto text-right text-sm text-stone-500">{variant.blurb}</span>
                </a>
              </li>
            {/each}
          </ul>
        {/if}
      </section>
    {/each}
  </div>
</div>
