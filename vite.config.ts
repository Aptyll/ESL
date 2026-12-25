import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative paths, so the built site works from any folder or host.
  base: './',
  plugins: [react()],
  test: { include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'content/**/*.test.mjs'] },
});
