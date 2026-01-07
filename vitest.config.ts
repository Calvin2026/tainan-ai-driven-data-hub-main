import { fileURLToPath } from 'node:url'
import { configDefaults, defineConfig, mergeConfig } from 'vitest/config'

import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: ['./vitest-setup.js'],
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
      coverage: {
        provider: 'v8',
        reporter: ['text', 'html', 'json'],
        exclude: [
          'node_modules/**',
          '**/*.spec.ts',
          '**/*.test.ts',
          '**/mockData/**',
          '**/__tests__/**',
          'e2e/**',
          'dist/**',
          'src/main.ts',
          'src/App.vue',
          '*.config.ts',
          '*.config.js',
        ],
        thresholds: {
          lines: 70,
          functions: 70,
          branches: 60,
        },
      },
    },
  }),
)
