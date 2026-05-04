import type { Meta, StoryObj } from '@storybook/react'

import {
  OnboardingWizard,
  OnboardingStep,
  OnboardingChecklist,
  OnboardingTour,
  OnboardingProgress,
} from '#/elements/saas/onboarding'
import type { OnboardingTask, OnboardingStepData } from '#/elements/saas/onboarding'

const meta: Meta<typeof OnboardingWizard> = {
  title: 'Elements/Saas/Onboarding',
  component: OnboardingWizard,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof OnboardingWizard>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const welcomeTasks: OnboardingTask[] = [
  { id: 'w1', label: 'Create your account', completed: true, required: true },
  { id: 'w2', label: 'Verify your email', completed: true, required: true },
  { id: 'w3', label: 'Read the welcome guide', completed: false, required: false },
]

const profileTasks: OnboardingTask[] = [
  { id: 'p1', label: 'Upload your avatar', completed: false, required: false },
  { id: 'p2', label: 'Set your display name', completed: false, required: true },
  { id: 'p3', label: 'Write a short bio', completed: false, required: false },
]

const teamTasks: OnboardingTask[] = [
  { id: 't1', label: 'Invite team members', completed: false, required: true },
  { id: 't2', label: 'Set team roles', completed: false, required: true },
]

const confirmTasks: OnboardingTask[] = [
  { id: 'c1', label: 'Review your settings', completed: false, required: true },
  { id: 'c2', label: 'Accept terms of service', completed: false, required: true },
]

const steps: OnboardingStepData[] = [
  {
    id: 'welcome',
    title: 'Welcome 👋',
    description: "Let's get you started with the basics.",
    tasks: welcomeTasks,
  },
  {
    id: 'profile',
    title: 'Your Profile',
    description: 'Tell us a bit about yourself.',
    tasks: profileTasks,
  },
  {
    id: 'team',
    title: 'Team Setup',
    description: 'Invite your colleagues and set permissions.',
    tasks: teamTasks,
  },
  {
    id: 'confirm',
    title: 'All Done!',
    description: 'Review and confirm your setup.',
    tasks: confirmTasks,
  },
]

// Steps where all tasks are completed
const allDoneSteps: OnboardingStepData[] = [
  {
    id: 'welcome',
    title: 'Welcome 👋',
    description: "Let's get you started with the basics.",
    tasks: welcomeTasks.map((t) => ({ ...t, completed: true })),
  },
  {
    id: 'profile',
    title: 'Your Profile',
    description: 'Tell us a bit about yourself.',
    tasks: profileTasks.map((t) => ({ ...t, completed: true })),
  },
  {
    id: 'team',
    title: 'Team Setup',
    description: 'Invite your colleagues and set permissions.',
    tasks: teamTasks.map((t) => ({ ...t, completed: true })),
  },
  {
    id: 'confirm',
    title: 'All Done!',
    description: 'Review and confirm your setup.',
    tasks: confirmTasks.map((t) => ({ ...t, completed: true })),
  },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <div className="max-w-2xl mx-auto py-12">
      <OnboardingWizard steps={steps} />
    </div>
  ),
}

export const CompletedState: Story = {
  render: () => (
    <div className="max-w-2xl mx-auto py-12">
      <OnboardingWizard steps={allDoneSteps} />
    </div>
  ),
}

export const ChecklistOnly: Story = {
  render: () => (
    <div className="max-w-md mx-auto py-12">
      <OnboardingChecklist tasks={welcomeTasks} />
    </div>
  ),
}

export const TourStep: Story = {
  render: () => (
    <div className="max-w-lg mx-auto py-12">
      <OnboardingTour
        steps={[
          {
            title: 'Dashboard',
            description: 'This is where you see your key metrics at a glance.',
          },
          {
            title: 'Settings',
            description: 'Configure your account preferences and team settings here.',
          },
          {
            title: 'Billing',
            description: 'Manage your subscription and view invoices.',
          },
        ]}
      />
    </div>
  ),
}
