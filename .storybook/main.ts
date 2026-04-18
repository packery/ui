import type { StorybookConfig } from '@storybook/react-vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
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
      '#/components': path.resolve(__dirname, '../src/components'),
      '#/lib': path.resolve(__dirname, '../src/lib'),
      '#/hooks': path.resolve(__dirname, '../src/hooks'),
      '#/styles': path.resolve(__dirname, '../src/styles'),
    }
    return config
  },
}
export default config
