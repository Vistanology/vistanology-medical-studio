import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { normalizeBasePath } from './src/lib/routeRecovery.ts';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_BASE_PATH');
  const base = normalizeBasePath(process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/');

  return {
    base,
    plugins: [react()],
    build: {
      target: 'es2022',
      cssCodeSplit: true,
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      css: true,
      restoreMocks: true,
    },
  };
});
