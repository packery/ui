import type { Meta, StoryObj } from '@storybook/react'

import {
  Stepper,
  StepperItem,
  StepperIndicator,
  StepperLabel,
  StepperDescription,
  StepperConnector,
} from '#/components/stepper'

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Stepper>

export const Default: Story = {
  render: () => (
    <Stepper activeStep={0} className="w-[600px]">
      <StepperItem>
        <StepperIndicator>1</StepperIndicator>
        <StepperLabel>Account</StepperLabel>
        <StepperDescription>Create your account</StepperDescription>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>2</StepperIndicator>
        <StepperLabel>Address</StepperLabel>
        <StepperDescription>Shipping details</StepperDescription>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>3</StepperIndicator>
        <StepperLabel>Payment</StepperLabel>
        <StepperDescription>Payment method</StepperDescription>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>4</StepperIndicator>
        <StepperLabel>Confirm</StepperLabel>
        <StepperDescription>Review and submit</StepperDescription>
      </StepperItem>
    </Stepper>
  ),
}

export const InProgress: Story = {
  render: () => (
    <Stepper activeStep={2} className="w-[600px]">
      <StepperItem>
        <StepperIndicator>1</StepperIndicator>
        <StepperLabel>Account</StepperLabel>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>2</StepperIndicator>
        <StepperLabel>Address</StepperLabel>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>3</StepperIndicator>
        <StepperLabel>Payment</StepperLabel>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>4</StepperIndicator>
        <StepperLabel>Confirm</StepperLabel>
      </StepperItem>
    </Stepper>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Stepper activeStep={1} orientation="vertical" className="w-[300px]">
      <StepperItem>
        <StepperIndicator>1</StepperIndicator>
        <div>
          <StepperLabel>Account</StepperLabel>
          <StepperDescription>Create your account</StepperDescription>
        </div>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>2</StepperIndicator>
        <div>
          <StepperLabel>Address</StepperLabel>
          <StepperDescription>Shipping details</StepperDescription>
        </div>
        <StepperConnector />
      </StepperItem>
      <StepperItem>
        <StepperIndicator>3</StepperIndicator>
        <div>
          <StepperLabel>Payment</StepperLabel>
          <StepperDescription>Payment method</StepperDescription>
        </div>
      </StepperItem>
    </Stepper>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Stepper activeStep={1} size="sm" className="w-[500px]">
        <StepperItem>
          <StepperIndicator>1</StepperIndicator>
          <StepperLabel>Step 1</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>2</StepperIndicator>
          <StepperLabel>Step 2</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>3</StepperIndicator>
          <StepperLabel>Step 3</StepperLabel>
        </StepperItem>
      </Stepper>
      <Stepper activeStep={1} size="lg" className="w-[500px]">
        <StepperItem>
          <StepperIndicator>1</StepperIndicator>
          <StepperLabel>Step 1</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>2</StepperIndicator>
          <StepperLabel>Step 2</StepperLabel>
          <StepperConnector />
        </StepperItem>
        <StepperItem>
          <StepperIndicator>3</StepperIndicator>
          <StepperLabel>Step 3</StepperLabel>
        </StepperItem>
      </Stepper>
    </div>
  ),
}
