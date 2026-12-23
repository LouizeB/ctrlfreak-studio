import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// Cada exemplo do catálogo vira um teste, com checagem de acessibilidade.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,
          plugins: [
            storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),
          ],
          test: {
            name: 'catalogo',
            browser: {
              enabled: true,
              headless: true,
              provider: playwright({
                launchOptions: { channel: process.env.BROWSER_CHANNEL },
              }),
              instances: [{ browser: 'chromium' }],
            },
          },
        },
      ],
    },
  }),
);
