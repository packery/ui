import preview from '#/.storybook/preview'
// import type { Meta, StoryObj } from '@storybook/react'
import {
  CalendarIcon,
  HomeIcon,
  InboxIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from '#/components/sidebar'

const navigationItems = [
  { title: 'Home', icon: HomeIcon, isActive: true },
  { title: 'Inbox', icon: InboxIcon },
  { title: 'Calendar', icon: CalendarIcon },
  { title: 'Search', icon: SearchIcon },
  { title: 'Users', icon: UsersIcon },
  { title: 'Settings', icon: SettingsIcon },
]

const meta = preview.meta({
  title: 'Components/Sidebar',
  component: Sidebar,
  subcomponents: {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger,
  },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <SidebarProvider>
        <Story />
      </SidebarProvider>
    ),
  ],
})

export default meta
// type Story = StoryObj<typeof Sidebar>

export const Default = meta.story({
  render: () => (
    <>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  A
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Acme Inc</span>
                  <span className="text-xs">Enterprise</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.isActive} tooltip={item.title}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium">Dashboard</span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="text-muted-foreground text-sm">
            Main content area. Use the trigger or press Ctrl+B to toggle the sidebar.
          </div>
        </div>
      </SidebarInset>
    </>
  ),
})

export const Collapsed = meta.story({
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={false}>
        <Story />
      </SidebarProvider>
    ),
  ],
  render: () => (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  A
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Acme Inc</span>
                  <span className="text-xs">Enterprise</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.isActive} tooltip={item.title}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium">Dashboard</span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="text-muted-foreground text-sm">
            Sidebar is collapsed to icon-only mode. Hover over icons to see tooltips.
          </div>
        </div>
      </SidebarInset>
    </>
  ),
})

export const FloatingVariant = meta.story({
  name: 'Variant: Floating',
  render: () => (
    <>
      <Sidebar variant="floating">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  F
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Floating</span>
                  <span className="text-xs">Variant</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.isActive}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium">Floating Sidebar</span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="text-muted-foreground text-sm">
            This sidebar uses the floating variant with rounded corners and shadow.
          </div>
        </div>
      </SidebarInset>
    </>
  ),
})

export const InsetVariant = meta.story({
  name: 'Variant: Inset',
  render: () => (
    <>
      <Sidebar variant="inset">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  I
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Inset</span>
                  <span className="text-xs">Variant</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.isActive}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium">Inset Sidebar</span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="text-muted-foreground text-sm">
            This sidebar uses the inset variant with a background-colored content area.
          </div>
        </div>
      </SidebarInset>
    </>
  ),
})

export const RightSide = meta.story({
  name: 'Side: Right',
  render: () => (
    <>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <span className="text-sm font-medium">Right Sidebar</span>
          <div className="ml-auto">
            <SidebarTrigger />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="text-muted-foreground text-sm">
            The sidebar is positioned on the right side.
          </div>
        </div>
      </SidebarInset>
      <Sidebar side="right">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  R
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Right Side</span>
                  <span className="text-xs">Panel</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.isActive}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </>
  ),
})

export const WithMultipleGroups = meta.story({
  name: 'Multiple Groups',
  render: () => (
    <>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  M
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Multi Group</span>
                  <span className="text-xs">Demo</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Main</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <HomeIcon />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <InboxIcon />
                    <span>Inbox</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <CalendarIcon />
                    <span>Calendar</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Management</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <UsersIcon />
                    <span>Users</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <SearchIcon />
                    <span>Search</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium">Multiple Groups</span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="text-muted-foreground text-sm">
            Sidebar with multiple navigation groups separated by dividers.
          </div>
        </div>
      </SidebarInset>
    </>
  ),
})
// import { userEvent } from 'storybook/test'
// import type { Meta, StoryObj } from '@storybook/react'

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '#/components/dropdown-menu'
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarGroupAction,
//   SidebarGroupContent,
//   SidebarGroupLabel,
//   SidebarHeader,
//   SidebarInset,
//   SidebarMenu,
//   SidebarMenuAction,
//   SidebarMenuBadge,
//   SidebarMenuItem,
//   SidebarMenuSub,
//   SidebarMenuSubButton,
//   SidebarMenuSubItem,
//   SidebarProvider,
//   SidebarRail,
//   SidebarSeparator,
//   SidebarTrigger,
// } from '#/components/sidebar'
// import {
//   Calendar,
//   ChevronRight,
//   ChevronUp,
//   Home,
//   Inbox,
//   Search,
//   Settings,
//   User2,
// } from 'lucide-react'

// /**
//  * A composable, themeable and customizable sidebar component.
//  */
// const meta = {
//   title: 'Components/Sidebar',
//   component: Sidebar,
//   tags: ['autodocs'],
//   argTypes: {
//     side: {
//       options: ['left', 'right'],
//       control: { type: 'radio' },
//     },
//     variant: {
//       options: ['sidebar', 'floating', 'inset'],
//       control: { type: 'radio' },
//     },
//     collapsible: {
//       options: ['offcanvas', 'icon', 'none'],
//       control: { type: 'radio' },
//     },
//   },
//   args: {
//     side: 'left',
//     variant: 'sidebar',
//     collapsible: 'icon',
//   },
//   parameters: {
//     layout: 'fullscreen',
//   },
//   decorators: [
//     (Story) => (
//       <SidebarProvider>
//         <Story />
//         <SidebarInset>
//           <header className="flex h-14 items-center gap-2 border-b px-4">
//             <SidebarTrigger />
//             <span className="text-sm text-muted-foreground">Page Title</span>
//           </header>
//           <div className="flex-1 p-4">
//             <p className="text-muted-foreground">Main content area</p>
//           </div>
//         </SidebarInset>
//       </SidebarProvider>
//     ),
//   ],
// } satisfies Meta<typeof Sidebar>

// export default meta

// type Story = StoryObj<typeof meta>

// // Menu items.
// const items = [
//   {
//     title: 'Home',
//     url: '#',
//     icon: Home,
//   },
//   {
//     title: 'Inbox',
//     url: '#',
//     icon: Inbox,
//     badge: '12',
//   },
//   {
//     title: 'Calendar',
//     url: '#',
//     icon: Calendar,
//   },
//   {
//     title: 'Search',
//     url: '#',
//     icon: Search,
//   },
//   {
//     title: 'Settings',
//     url: '#',
//     icon: Settings,
//   },
// ]

// /**
//  * A simple sidebar with a group of menu items.
//  */
// export const Simple: Story = {
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Application</SidebarGroupLabel>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     render={(props) => <a href={item.url} {...props} />}
//                     tooltip={item.title}
//                   >
//                     <item.icon />
//                     <span>{item.title}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar with collapsible sub-menus for hierarchical navigation.
//  */
// export const WithSubMenus: Story = {
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton tooltip="Application">
//               <Calendar />
//               <span>Application</span>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Platform</SidebarGroupLabel>
//           <SidebarMenu>
//             <SidebarMenuItem>
//               <SidebarMenuButton tooltip="Getting Started">
//                 <Home />
//                 <span>Getting Started</span>
//               </SidebarMenuButton>
//               <SidebarMenuSub>
//                 <SidebarMenuSubItem>
//                   <SidebarMenuSubButton render={<a />}>Installation</SidebarMenuSubButton>
//                 </SidebarMenuSubItem>
//                 <SidebarMenuSubItem>
//                   <SidebarMenuSubButton render={<a />}>Project Structure</SidebarMenuSubButton>
//                 </SidebarMenuSubItem>
//                 <SidebarMenuSubItem>
//                   <SidebarMenuSubButton render={<a />}>Deployment</SidebarMenuSubButton>
//                 </SidebarMenuSubItem>
//               </SidebarMenuSub>
//             </SidebarMenuItem>
//             <SidebarMenuItem>
//               <SidebarMenuButton tooltip="Settings">
//                 <Settings />
//                 <span>Settings</span>
//               </SidebarMenuButton>
//               <SidebarMenuSub>
//                 <SidebarMenuSubItem>
//                   <SidebarMenuSubButton render={<a />}>General</SidebarMenuSubButton>
//                 </SidebarMenuSubItem>
//                 <SidebarMenuSubItem>
//                   <SidebarMenuSubButton render={<a />}>Team</SidebarMenuSubButton>
//                 </SidebarMenuSubItem>
//                 <SidebarMenuSubItem>
//                   <SidebarMenuSubButton render={<a />}>Billing</SidebarMenuSubButton>
//                 </SidebarMenuSubItem>
//               </SidebarMenuSub>
//             </SidebarMenuItem>
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar with badges showing notification counts.
//  */
// export const WithBadges: Story = {
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Navigation</SidebarGroupLabel>
//           <SidebarMenu>
//             {items.map((item) => (
//               <SidebarMenuItem key={item.title}>
//                 <SidebarMenuButton
//                   render={(props) => <a href={item.url} {...props} />}
//                   tooltip={item.title}
//                 >
//                   <item.icon />
//                   <span>{item.title}</span>
//                 </SidebarMenuButton>
//                 {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
//               </SidebarMenuItem>
//             ))}
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar with menu actions (buttons that appear on hover).
//  */
// export const WithMenuActions: Story = {
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Projects</SidebarGroupLabel>
//           <SidebarMenu>
//             <SidebarMenuItem>
//               <SidebarMenuButton tooltip="Active Project">
//                 <Home />
//                 <span>Active Project</span>
//               </SidebarMenuButton>
//               <SidebarMenuAction showOnHover>
//                 <ChevronRight />
//               </SidebarMenuAction>
//             </SidebarMenuItem>
//             <SidebarMenuItem>
//               <SidebarMenuButton tooltip="Archived Project">
//                 <Inbox />
//                 <span>Archived Project</span>
//               </SidebarMenuButton>
//               <SidebarMenuAction showOnHover>
//                 <ChevronRight />
//               </SidebarMenuAction>
//             </SidebarMenuItem>
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar with a group action button and separator.
//  */
// export const WithGroupActions: Story = {
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Personal</SidebarGroupLabel>
//           <SidebarGroupAction render={<a />} tooltip="Add Personal Project">
//             <ChevronRight />
//           </SidebarGroupAction>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.slice(0, 3).map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     render={(props) => <a href={item.url} {...props} />}
//                     tooltip={item.title}
//                   >
//                     <item.icon />
//                     <span>{item.title}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//         <SidebarSeparator />
//         <SidebarGroup>
//           <SidebarGroupLabel>Workspace</SidebarGroupLabel>
//           <SidebarGroupAction render={<a />} tooltip="Add Workspace Project">
//             <ChevronRight />
//           </SidebarGroupAction>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.slice(3).map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     render={(props) => <a href={item.url} {...props} />}
//                     tooltip={item.title}
//                   >
//                     <item.icon />
//                     <span>{item.title}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar with a footer menu item containing a dropdown.
//  */
// export const Footer: Story = {
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent />
//       <SidebarFooter>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <DropdownMenu>
//               <DropdownMenuTrigger render={<SidebarMenuButton />}>
//                 <User2 /> Username
//                 <ChevronUp className="ml-auto" />
//               </DropdownMenuTrigger>
//               <DropdownMenuContent side="top" className="w-(--anchor-width)">
//                 <DropdownMenuItem>
//                   <span>Account</span>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem>
//                   <span>Billing</span>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem>
//                   <span>Sign out</span>
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarFooter>
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar with the floating variant and inset main content area.
//  */
// export const Floating: Story = {
//   args: {
//     variant: 'floating',
//   },
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Application</SidebarGroupLabel>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     render={(props) => <a href={item.url} {...props} />}
//                     tooltip={item.title}
//                   >
//                     <item.icon />
//                     <span>{item.title}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar positioned on the right side.
//  */
// export const RightSide: Story = {
//   args: {
//     side: 'right',
//   },
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Application</SidebarGroupLabel>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     render={(props) => <a href={item.url} {...props} />}
//                     tooltip={item.title}
//                   >
//                     <item.icon />
//                     <span>{item.title}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//       <SidebarRail />
//     </Sidebar>
//   ),
// }

// /**
//  * A sidebar that does not collapse (always expanded).
//  */
// export const NonCollapsible: Story = {
//   args: {
//     collapsible: 'none',
//   },
//   render: (args) => (
//     <Sidebar {...args}>
//       <SidebarHeader />
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Application</SidebarGroupLabel>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {items.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton render={(props) => <a href={item.url} {...props} />}>
//                     <item.icon />
//                     <span>{item.title}</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//       <SidebarFooter />
//     </Sidebar>
//   ),
// }

// export const ShouldCloseOpen: Story = {
//   ...Simple,
//   name: 'when clicking the trigger, should close and open the sidebar',
//   tags: ['!dev', '!autodocs'],
//   play: async ({ canvas, step }) => {
//     const sidebarBtn = await canvas.findByRole('button', {
//       name: /toggle/i,
//     })
//     await step('close the sidebar', async () => {
//       await userEvent.click(sidebarBtn)
//     })

//     await step('reopen the sidebar', async () => {
//       await userEvent.click(sidebarBtn)
//     })
//   },
// }
