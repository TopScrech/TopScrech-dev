import tailwindcss from "@tailwindcss/vite";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import adapter from "@sveltejs/adapter-bun";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      alias: { "$lib": "src/lib" },
      preprocess: vitePreprocess(),
      adapter: adapter(),
      files: { assets: "public" }
    })
  ]
});
