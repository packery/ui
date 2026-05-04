import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  CalendarIcon,
  CreditCardIcon,
  MailIcon,
  RocketIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from 'lucide-react'

import { Button } from '#/components/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '#/components/command'

const meta: Meta<typeof Command> = {
  title: 'Components/Command',
  component: Command,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Command>

export const Default: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md md:min-w-112.5">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem>
            <SmileIcon />
            <span>Search Emoji</span>
          </CommandItem>
          <CommandItem>
            <RocketIcon />
            <span>Launch</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <CreditCardIcon />
            <span>Billing</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const WithDisabledItems: Story = {
  name: 'With Disabled Items',
  render: () => (
    <Command className="rounded-lg border shadow-md md:min-w-112.5">
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem>
            <RocketIcon />
            <span>Deploy</span>
          </CommandItem>
          <CommandItem disabled>
            <SettingsIcon />
            <span>Admin Settings (Restricted)</span>
          </CommandItem>
          <CommandItem>
            <UserIcon />
            <span>Invite Team Member</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const DialogVariant: Story = {
  name: 'Command Dialog',
  render: function CommandDialogStory() {
    const [open, setOpen] = React.useState(false)

    React.useEffect(() => {
      const down = (e: KeyboardEvent) => {
        if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
          e.preventDefault()
          setOpen((prev) => !prev)
        }
      }
      document.addEventListener('keydown', down)
      return () => document.removeEventListener('keydown', down)
    }, [])

    return (
      <>
        <Button
          variant="outline"
          className="text-muted-foreground w-65 justify-start text-sm"
          onClick={() => setOpen(true)}
        >
          <span>Search commands...</span>
          <kbd className="bg-muted text-muted-foreground pointer-events-none ml-auto inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>
                <CalendarIcon />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <SmileIcon />
                <span>Search Emoji</span>
              </CommandItem>
              <CommandItem>
                <RocketIcon />
                <span>Launch</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>
                <UserIcon />
                <span>Profile</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCardIcon />
                <span>Billing</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <SettingsIcon />
                <span>Settings</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </>
    )
  },
}
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
//   CommandSeparator,
// } from '#/components/command'
// import { expect, userEvent, within } from 'storybook/test'

// /**
//  * Fast, composable, unstyled command menu for React.
//  */
// const meta = {
//   title: 'Components/Command',
//   component: Command,
//   tags: ['autodocs'],
//   argTypes: {},
//   args: {
//     className: 'rounded-lg w-96 border shadow-md',
//   },
//   render: (args) => (
//     <Command {...args}>
//       <CommandInput placeholder="Type a command or search..." />
//       <CommandList>
//         <CommandEmpty>No results found.</CommandEmpty>
//         <CommandGroup heading="Suggestions">
//           <CommandItem>Calendar</CommandItem>
//           <CommandItem>Search Emoji</CommandItem>
//           <CommandItem disabled>Calculator</CommandItem>
//         </CommandGroup>
//         <CommandSeparator />
//         <CommandGroup heading="Settings">
//           <CommandItem>Profile</CommandItem>
//           <CommandItem>Billing</CommandItem>
//           <CommandItem>Settings</CommandItem>
//         </CommandGroup>
//       </CommandList>
//     </Command>
//   ),
//   parameters: {
//     layout: 'centered',
//   },
// } satisfies Meta<typeof Command>

// export default meta

// type Story = StoryObj<typeof meta>

// /**
//  * The default form of the command.
//  */
// export const Default: Story = {}

// export const TypingInCombobox: Story = {
//   name: 'when typing into the combobox, should filter results',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvasElement }) => {
//     const canvas = within(canvasElement)
//     const input = canvas.getByRole('textbox')

//     // Search for "calendar" which should return a single result
//     await userEvent.type(input, 'calen', { delay: 100 })
//     expect(canvas.getAllByRole('option', { name: /calendar/i })).toHaveLength(1)

//     await userEvent.clear(input)

//     // Search for "story" which should return multiple results
//     await userEvent.type(input, 'se', { delay: 100 })
//     expect(canvas.getAllByRole('option').length).toBeGreaterThan(1)
//     expect(canvas.getAllByRole('option', { name: /search/i })).toHaveLength(1)

//     await userEvent.clear(input)

//     // Search for "story" which should return no results
//     await userEvent.type(input, 'story', { delay: 100 })
//     expect(canvas.queryAllByRole('option', { hidden: false })).toHaveLength(0)
//     expect(canvas.getByText(/no results/i)).toBeVisible()
//   },
// }
