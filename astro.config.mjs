import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lfsadvogados.com.br',
  output: 'static',
  build: {
    format: 'directory',
  },
});
