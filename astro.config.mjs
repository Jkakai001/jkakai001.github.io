import { defineConfig } from 'astro/config';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';
export default defineConfig({
  site: 'https://jkakai001.github.io',
  output: 'static',
  integrations: [tina()],
  vite: { plugins: [tinaAdminDevRedirect()], ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] } },
});
