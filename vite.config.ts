import { sentrySvelteKit } from "@sentry/sveltekit/vite";
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { heyApiPlugin } from '@hey-api/vite-plugin';

export default defineConfig({
  plugins: [sentrySvelteKit({
    org: "audiosurfresearch",
    project: "wavebreaker-frontend"
  }), heyApiPlugin({
    config: {
      input: './openapi/api-1.json',
      output: 'src/lib/api',
      plugins: [
        { enums: "typescript", name: "@hey-api/typescript" }, '@hey-api/sdk'
      ]
    },
  }), tailwindcss(), sveltekit({
    // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
    // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
    // See https://svelte.dev/docs/kit/adapters for more information about adapters.
    adapter: adapter(),
    tracing: {
      server: true,
    },
    compilerOptions: {
      experimental: {async: true}
    }
  })],
  server: { allowedHosts: ['wavebreaker.local'] }
});
