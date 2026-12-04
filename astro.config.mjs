// @ts-check
import { defineConfig } from 'astro/config';
import { wgslVitePlugin } from 'vgpu/client';

export default defineConfig({
  vite: {
    plugins: [wgslVitePlugin()],
  },
});
