import type { StorybookConfig } from '@storybook/react-vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
// import {Canvas, Meta} from '@storybook/addon-docs/blocks'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: [
    // "@chromatic-com/storybook",
    // "@storybook/addon-vitest",
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    // "@storybook/addon-onboarding"
  ],

  framework: '@storybook/react-vite',
  viteFinal: (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss()]
    config.resolve ??= {}
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string> | undefined),
      '#/assets': path.resolve(__dirname, '../src/assets'),
      '#/components': path.resolve(__dirname, '../src/components'),
      '#/elements': path.resolve(__dirname, '../src/elements'),
      '#/hooks': path.resolve(__dirname, '../src/hooks'),
      '#/icons': path.resolve(__dirname, '../src/icons'),
      '#/lib': path.resolve(__dirname, '../src/lib'),
      '#/themes': path.resolve(__dirname, '../src/themes'),
    }
    return config
  },
}
export default config
