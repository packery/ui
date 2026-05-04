import type { Meta, StoryObj } from '@storybook/react'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/tabs'
import { Button } from '#/components/button'

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  subcomponents: { Tabs, TabsList, TabsTrigger, TabsContent },
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-100">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="space-y-4 rounded-lg border p-4">
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Account</h3>
            <p className="text-muted-foreground text-sm">
              Make changes to your account here. Click save when you&apos;re done.
            </p>
          </div>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              defaultValue="Pedro Duarte"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium">
              Username
            </label>
            <input
              id="username"
              defaultValue="@peduarte"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <Button>Save changes</Button>
        </div>
      </TabsContent>
      <TabsContent value="password">
        <div className="space-y-4 rounded-lg border p-4">
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Password</h3>
            <p className="text-muted-foreground text-sm">
              Change your password here. After saving, you&apos;ll be logged out.
            </p>
          </div>
          <div className="space-y-2">
            <label htmlFor="current" className="text-sm font-medium">
              Current password
            </label>
            <input
              id="current"
              type="password"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="new" className="text-sm font-medium">
              New password
            </label>
            <input
              id="new"
              type="password"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <Button>Save password</Button>
        </div>
      </TabsContent>
    </Tabs>
  ),
}

export const LineVariant: Story = {
  name: 'Line Variant',
  render: () => (
    <Tabs defaultValue="overview" className="w-100">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <div className="p-4 text-sm">Overview content goes here.</div>
      </TabsContent>
      <TabsContent value="analytics">
        <div className="p-4 text-sm">Analytics content goes here.</div>
      </TabsContent>
      <TabsContent value="reports">
        <div className="p-4 text-sm">Reports content goes here.</div>
      </TabsContent>
    </Tabs>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="general" orientation="vertical" className="w-100">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <div className="rounded-lg border p-4 text-sm">General settings content.</div>
      </TabsContent>
      <TabsContent value="security">
        <div className="rounded-lg border p-4 text-sm">Security settings content.</div>
      </TabsContent>
      <TabsContent value="notifications">
        <div className="rounded-lg border p-4 text-sm">Notification preferences content.</div>
      </TabsContent>
    </Tabs>
  ),
}

export const DisabledTab: Story = {
  name: 'Disabled Tab',
  render: () => (
    <Tabs defaultValue="active" className="w-100">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Disabled
        </TabsTrigger>
        <TabsTrigger value="other">Other</TabsTrigger>
      </TabsList>
      <TabsContent value="active">
        <div className="p-4 text-sm">Active tab content.</div>
      </TabsContent>
      <TabsContent value="other">
        <div className="p-4 text-sm">Other tab content.</div>
      </TabsContent>
    </Tabs>
  ),
}
// import { expect, userEvent, waitFor } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/tabs'

// /**
//  * A set of layered sections of content—known as tab panels—that are displayed
//  * one at a time.
//  */
// const meta = {
//   title: 'Components/Tabs',
//   component: Tabs,
//   tags: ['autodocs'],
//   argTypes: {
//     variant: {
//       control: 'select',
//       options: ['default', 'line'],
//       description: 'The visual style variant of the tabs list',
//     },
//   },
//   args: {
//     defaultValue: 'account',
//     className: 'w-96',
//     variant: 'default',
//   },
//   render: (args) => (
//     <Tabs defaultValue={args.defaultValue} className={args.className}>
//       <TabsList variant={args.variant} className="grid grid-cols-2">
//         <TabsTrigger value="account">Account</TabsTrigger>
//         <TabsTrigger value="password">Password</TabsTrigger>
//       </TabsList>
//       <TabsContent value="account">Make changes to your account here.</TabsContent>
//       <TabsContent value="password">Change your password here.</TabsContent>
//     </Tabs>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Tabs>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the tabs.
//  */
// export const Default: Story = {}

// /**
//  * Use the `line` variant for a minimal tab style with an underline indicator.
//  */
// export const Line: Story = {
//   args: {
//     variant: 'line',
//   },
// }

// export const ShouldChangeTabs: Story = {
//   name: 'when clicking a tab, should change the content',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvas, step }) => {
//     const tabs = await canvas.findAllByRole('tab')

//     for (let i = 0; i < tabs.length; i++) {
//       await step(`click the '${tabs[i]!.innerText}' tab`, async () => {
//         await userEvent.click(tabs[i]!)
//         await waitFor(() => expect(tabs[i]).toHaveAttribute('aria-selected', 'true'))
//         await expect(
//           await canvas.queryByRole('tabpanel', { name: tabs[i]!.innerText }),
//         ).toBeVisible()
//       })

//       await step('check other tabs are not selected', async () => {
//         for (let j = 0; j < tabs.length; j++) {
//           if (j !== i) {
//             expect(tabs[j]).toHaveAttribute('aria-selected', 'false')
//             expect(await canvas.queryByRole('tabpanel', { name: tabs[j]!.innerText })).toBeNull()
//           }
//         }
//       })
//     }
//   },
// }
