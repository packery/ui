import type { Meta, StoryObj } from '@storybook/react'
import {
  BarChart2Icon,
  FileTextIcon,
  HomeIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from './sidebar'

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'radio', options: ['left', 'right'] },
    variant: { control: 'radio', options: ['sidebar', 'floating', 'inset'] },
    collapsible: { control: 'radio', options: ['offcanvas', 'icon', 'none'] },
  },
  args: {
    side: 'left',
    variant: 'sidebar',
    collapsible: 'offcanvas',
  },
  decorators: [
    (Story) => (
      <div className="h-[500px] w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

const navItems = [
  { icon: HomeIcon, label: 'Home' },
  { icon: LayoutDashboardIcon, label: 'Dashboard' },
  { icon: BarChart2Icon, label: 'Analytics' },
  { icon: UsersIcon, label: 'Users' },
  { icon: FileTextIcon, label: 'Documents' },
]

/** Default sidebar with navigation items and a trigger button. */
export const Default: Story = {
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader className="px-4 py-3 font-semibold text-sm">Packery UI</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map(({ icon: Icon, label }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton>
                      <Icon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="px-4 py-3">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Page Content</span>
        </header>
        <main className="p-6 text-sm text-muted-foreground">
          Main content area. Toggle the sidebar with the trigger button.
        </main>
      </SidebarInset>
    </SidebarProvider>
  ),
}

/** Icon-collapsible sidebar — collapses to icon-only strip. */
export const IconCollapsible: Story = {
  args: { collapsible: 'icon' },
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map(({ icon: Icon, label }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton tooltip={label}>
                      <Icon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Icon Collapsible</span>
        </header>
        <main className="p-6 text-sm text-muted-foreground">
          Collapse the sidebar to see icon-only mode with tooltips.
        </main>
      </SidebarInset>
    </SidebarProvider>
  ),
}

/** Floating sidebar variant — appears as a floating panel. */
export const Floating: Story = {
  args: { variant: 'floating' },
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map(({ icon: Icon, label }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton>
                      <Icon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Floating Sidebar</span>
        </header>
        <main className="p-6 text-sm text-muted-foreground">
          The sidebar floats over the content area.
        </main>
      </SidebarInset>
    </SidebarProvider>
  ),
}

/** Right-side sidebar. */
export const RightSide: Story = {
  args: { side: 'right' },
  render: (args) => (
    <SidebarProvider>
      <SidebarInset>
        <header className="flex h-12 items-center justify-between border-b px-4">
          <span className="text-sm font-medium">Right Sidebar</span>
          <SidebarTrigger />
        </header>
        <main className="p-6 text-sm text-muted-foreground">
          The sidebar is anchored to the right side.
        </main>
      </SidebarInset>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Details</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.slice(0, 3).map(({ icon: Icon, label }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton>
                      <Icon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  ),
}

/** Active item highlighted — shows isActive state. */
export const WithActiveItem: Story = {
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map(({ icon: Icon, label }, i) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton isActive={i === 1}>
                      <Icon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Dashboard</span>
        </header>
        <main className="p-6 text-sm text-muted-foreground">Dashboard is the active route.</main>
      </SidebarInset>
    </SidebarProvider>
  ),
}
