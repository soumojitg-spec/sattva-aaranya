import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The build inlines JS + CSS into dist/index.html, so the finished page can be
// opened straight from disk (double-click) for client presentations.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
});
