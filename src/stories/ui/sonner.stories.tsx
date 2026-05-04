import type { Meta, StoryObj } from '@storybook/react'
import { toast } from 'sonner'

import { Button } from '#/components/button'
import { Toaster } from '#/components/sonner'

const meta: Meta<typeof Toaster> = {
  title: 'Components/Sonner',
  component: Toaster,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div>
        <Story />
        <Toaster />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Toaster>

export const Default: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast('Event has been created.')}>
      Show Toast
    </Button>
  ),
}

export const Success: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.success('Event has been created successfully.', {
          style: {
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
          },
        })
      }
    >
      Show Success
    </Button>
  ),
}

export const Error: Story = {
  name: 'Error',
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.error('Something went wrong.', {
          style: {
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
          },
        })
      }
    >
      Show Error
    </Button>
  ),
}

export const Warning: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.warning('Please review your input.', {
          style: {
            background: '#fffbeb',
            border: '1px solid #fde68a',
            color: '#92400e',
          },
        })
      }
    >
      Show Warning
    </Button>
  ),
}

export const Info: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.info('Your trial expires in 3 days.', {
          style: {
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            color: '#1e40af',
          },
        })
      }
    >
      Show Info
    </Button>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('Event has been created.', {
          action: {
            label: 'Undo',
            onClick: () => console.log('Undo'),
          },
        })
      }
    >
      Show With Action
    </Button>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('Event Created', {
          description: 'Sunday, December 03, 2023 at 9:00 AM',
        })
      }
    >
      Show With Description
    </Button>
  ),
}
// import { action } from 'storybook/actions'
// import { expect, userEvent, waitFor, within } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'
// import { toast } from 'sonner'

// import { Button } from '#/components/button'
// import { Toaster } from '#/components/sonner'

// /**
//  * An opinionated toast component for React.
//  */
// const meta: Meta<typeof Toaster> = {
//   title: 'Components/Sonner',
//   component: Toaster,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     position: 'bottom-right',
//   },
//   parameters: {
//     layout: 'fullscreen',
//   },
//   render: (args) => (
//     <div className="flex min-h-96 items-center justify-center space-x-2">
//       <Button
//         onClick={() =>
//           toast('Event has been created', {
//             description: new Date().toLocaleString(),
//             action: {
//               label: 'Undo',
//               onClick: action('Undo clicked'),
//             },
//           })
//         }
//       >
//         Show Toast
//       </Button>
//       <Toaster {...args} />
//     </div>
//   ),
// } satisfies Meta<typeof Toaster>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the toaster.
//  */
// export const Default: Story = {}

// export const ShouldShowToast: Story = {
//   name: 'when clicking Show Toast button, should show a toast',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)
//     const triggerBtn = await canvasBody.findByRole('button', {
//       name: /show/i,
//     })

//     await step('create a toast', async () => {
//       await userEvent.click(triggerBtn)
//       await waitFor(() => expect(canvasBody.queryByRole('listitem')).toBeInTheDocument())
//     })

//     await step('create more toasts', async () => {
//       await userEvent.click(triggerBtn)
//       await userEvent.click(triggerBtn)
//       await waitFor(() => expect(canvasBody.getAllByRole('listitem')).toHaveLength(3))
//     })
//   },
// }

// export const ShouldCloseToast: Story = {
//   name: 'when clicking the close button, should close the toast',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement, step }) => {
//     const canvasBody = within(canvasElement.ownerDocument.body)
//     const triggerBtn = await canvasBody.findByRole('button', {
//       name: /show/i,
//     })

//     await step('create a toast', async () => {
//       await userEvent.click(triggerBtn)
//     })

//     await step('close the toast', async () => {
//       await userEvent.click(await canvasBody.findByRole('button', { name: /undo/i }))
//       await waitFor(() => expect(canvasBody.queryByRole('listitem')).not.toBeInTheDocument())
//     })
//   },
// }
