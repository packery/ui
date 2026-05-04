import '../src/themes/global.css'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import { useEffect } from 'react'
import { MINIMAL_VIEWPORTS } from 'storybook/viewport'
import { DocsContainer } from '@storybook/addon-docs/blocks'
import { cn } from '../src/lib/utils'
import { TooltipProvider } from '../src/components/tooltip'

export default definePreview({
  addons: [addonDocs()],
  //👇 Enables auto-generated documentation for all stories
  tags: ['autodocs'],
  parameters: {
    viewport: {
      options: MINIMAL_VIEWPORTS,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    backgrounds: {
      default: 'dark',
      options: {
        dark: { name: 'Dark', value: '#222' },
        light: { name: 'Light', value: '#fefefe' },
      },
    },
    layout: 'fullscreen',
    docs: {
      container: DocsContainer,
    },

    // a11y: {
    //   // 'todo' - show a11y violations in the test UI only
    //   // 'error' - fail CI on a11y violations
    //   // 'off' - skip a11y checks entirely
    //   test: 'todo',
    // },

    // initialGlobals: {
    //   // 👇 Set the initial background color
    //   backgrounds: { value: 'dark' },
    // },
  },
  // render: (a, b) => {

  // },
  // renderToCanvas: () => {},
  decorators(Story, { globals }) {
    // const { parameters, viewMode, userEvent, context, globals, initialArgs, loaded } = args
    const theme = globals?.backgrounds?.value

    useEffect(() => {
      const root = window.document.documentElement

      root.classList.remove('light', 'dark')

      if (theme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'

        root.classList.add(systemTheme)
        return
      }

      root.classList.add(theme)
    }, [theme])

    return (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    )
    // return (
    //   <div
    //     className={cn(
    //       'mx-auto flex w-full max-w-lg min-w-0 flex-col gap-1 self-stretch lg:max-w-none',
    //     )}
    //   >
    //     <div
    //       className={cn(
    //         "ring-1 ring-foreground/10 flex min-w-0 flex-1 flex-col items-start gap-6 rounded-xl bg-card py-12 px-20 text-foreground style-lyra:rounded-none style-sera:rounded-none *:[div:not([class*='w-'])]:w-full",
    //       )}
    //     >
    //       <Story />
    //     </div>
    //   </div>
    // )
  },

  // applyDecorators(a, b) {},
  // mount(context) {},
  // argsEnhancers: [],
  // argTypesEnhancers: [
  //   (ctx) => {
  //     const s = ctx.subcomponents
  //     console.log(s)
  //     return {
  //       tes: {
  //         name: 'test',
  //       },
  //     }
  //   },
  // ],
})

// const preview: Preview = {
//   parameters: {
//     controls: {
//       matchers: {
//         color: /(background|color)$/i,
//         date: /Date$/i,
//       },
//     },

//     a11y: {
//       // 'todo' - show a11y violations in the test UI only
//       // 'error' - fail CI on a11y violations
//       // 'off' - skip a11y checks entirely
//       test: 'todo',
//     },
//   },
// }

// export default preview
