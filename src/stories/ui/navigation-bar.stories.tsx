import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  HomeIcon,
  SearchIcon,
  BellIcon,
  UserIcon,
  SettingsIcon,
  MessageCircleIcon,
} from 'lucide-react'

import { NavigationBar, NavigationBarItem } from '#/components/navigation-bar'

const meta: Meta<typeof NavigationBar> = {
  title: 'Components/NavigationBar',
  component: NavigationBar,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof NavigationBar>

const items = [
  { value: 'home', icon: HomeIcon, label: 'Home' },
  { value: 'search', icon: SearchIcon, label: 'Search' },
  { value: 'notifications', icon: BellIcon, label: 'Alerts' },
  { value: 'profile', icon: UserIcon, label: 'Profile' },
]

export const Default: Story = {
  render: () => (
    <NavigationBar defaultValue="home">
      {items.map(({ value, icon: Icon, label }) => (
        <NavigationBarItem key={value} value={value} aria-label={label}>
          <Icon className="size-5" />
          <span className="text-[10px] leading-tight md:sr-only">{label}</span>
        </NavigationBarItem>
      ))}
    </NavigationBar>
  ),
}

export const ThreeItems: Story = {
  render: () => (
    <NavigationBar defaultValue="home">
      <NavigationBarItem value="home" aria-label="Home">
        <HomeIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Home</span>
      </NavigationBarItem>
      <NavigationBarItem value="search" aria-label="Search">
        <SearchIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Search</span>
      </NavigationBarItem>
      <NavigationBarItem value="profile" aria-label="Profile">
        <UserIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Profile</span>
      </NavigationBarItem>
    </NavigationBar>
  ),
}

export const FiveItems: Story = {
  render: () => (
    <NavigationBar defaultValue="home">
      <NavigationBarItem value="home" aria-label="Home">
        <HomeIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Home</span>
      </NavigationBarItem>
      <NavigationBarItem value="search" aria-label="Search">
        <SearchIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Search</span>
      </NavigationBarItem>
      <NavigationBarItem value="messages" aria-label="Messages">
        <MessageCircleIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Chat</span>
      </NavigationBarItem>
      <NavigationBarItem value="notifications" aria-label="Notifications">
        <BellIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Alerts</span>
      </NavigationBarItem>
      <NavigationBarItem value="profile" aria-label="Profile">
        <UserIcon className="size-5" />
        <span className="text-[10px] leading-tight md:sr-only">Profile</span>
      </NavigationBarItem>
    </NavigationBar>
  ),
}

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState('home')

    return (
      <div className="flex flex-col items-center gap-8">
        <p className="text-sm text-muted-foreground">
          Active: <span className="font-medium text-foreground">{value}</span>
        </p>
        <NavigationBar value={value} onValueChange={setValue}>
          <NavigationBarItem value="home" aria-label="Home">
            <HomeIcon className="size-5" />
            <span className="text-[10px] leading-tight md:sr-only">Home</span>
          </NavigationBarItem>
          <NavigationBarItem value="search" aria-label="Search">
            <SearchIcon className="size-5" />
            <span className="text-[10px] leading-tight md:sr-only">Search</span>
          </NavigationBarItem>
          <NavigationBarItem value="settings" aria-label="Settings">
            <SettingsIcon className="size-5" />
            <span className="text-[10px] leading-tight md:sr-only">Settings</span>
          </NavigationBarItem>
          <NavigationBarItem value="profile" aria-label="Profile">
            <UserIcon className="size-5" />
            <span className="text-[10px] leading-tight md:sr-only">Profile</span>
          </NavigationBarItem>
        </NavigationBar>
      </div>
    )
  },
}
