import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import {
  CalendarIcon,
  FileIcon,
  MailIcon,
  SearchIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from 'lucide-react'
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
import { Button } from '#/components/button'
import { useState } from 'react'

const meta = {
  title: 'Components/Command',
  component: Command,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

/** Basic command palette with grouped items and keyboard shortcuts. */
export const Default: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md w-[400px]">
      <CommandInput placeholder="Type a command or search…" />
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
            <MailIcon />
            <span>Mail</span>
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
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

/** Command with pre-selected items shown via checked state. */
export const WithCheckedItems: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md w-[400px]">
      <CommandInput placeholder="Filter frameworks…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Frameworks">
          <CommandItem value="next" keywords={['next', 'nextjs']}>
            <span>Next.js</span>
          </CommandItem>
          <CommandItem value="remix" keywords={['remix']}>
            <span>Remix</span>
          </CommandItem>
          <CommandItem value="astro" keywords={['astro']}>
            <span>Astro</span>
          </CommandItem>
          <CommandItem value="nuxt" keywords={['nuxt', 'vue']}>
            <span>Nuxt</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

/** CommandDialog opens a floating command palette triggered by a button. */
export const DialogVariant: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex flex-col items-center gap-4">
        <Button variant="outline" onClick={() => setOpen(true)}>
          <SearchIcon />
          Open Command Palette
          <CommandShortcut>⌘K</CommandShortcut>
        </Button>
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          title="Command Palette"
          description="Search for commands and actions"
        >
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem onSelect={() => setOpen(false)}>
                <FileIcon />
                <span>Dashboard</span>
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                <UserIcon />
                <span>Profile</span>
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                <SettingsIcon />
                <span>Settings</span>
                <CommandShortcut>⌘,</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </div>
    )
  },
}

/** Empty state when no items match the search query. */
export const EmptyState: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md w-[400px]">
      <CommandInput placeholder="Search something obscure…" defaultValue="xyzzy" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Items">
          <CommandItem>Item A</CommandItem>
          <CommandItem>Item B</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
