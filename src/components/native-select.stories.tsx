import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'

import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from './field'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from './native-select'

const meta = {
  title: 'Components/NativeSelect',
  component: NativeSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    'size': {
      control: 'select',
      options: ['default', 'sm'],
      description: 'Controls vertical density of the select trigger.',
    },
    'defaultValue': {
      control: 'select',
      options: ['us', 'ca', 'gb', 'de', 'jp', 'au'],
      description: 'Initial selected option for uncontrolled usage.',
    },
    'disabled': {
      control: 'boolean',
      description: 'Prevents interaction and dims the field.',
    },
    'required': {
      control: 'boolean',
      description: 'Marks the field as required in form semantics.',
    },
    'aria-invalid': {
      control: 'boolean',
      description: 'Marks the field as invalid for validation styles and assistive tech.',
    },
    'onChange': {
      control: false,
    },
    'className': {
      table: { disable: true },
    },
    'style': {
      table: { disable: true },
    },
    'value': {
      table: { disable: true },
    },
    'children': {
      table: { disable: true },
    },
    'multiple': {
      table: { disable: true },
    },
  },
  args: {
    'id': 'country-select',
    'name': 'country',
    'size': 'default',
    'defaultValue': 'us',
    'disabled': false,
    'required': false,
    'aria-invalid': false,
    'onChange': fn(),
  },
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

/** Base country selector with deterministic options and grouped regions. */
export const Default: Story = {
  render: (args) => (
    <div className="w-[22rem]">
      <Field>
        <FieldLabel htmlFor={args.id}>Country</FieldLabel>
        <FieldContent>
          <NativeSelect {...args} className="w-full">
            <NativeSelectOptGroup label="North America">
              <NativeSelectOption value="us">United States</NativeSelectOption>
              <NativeSelectOption value="ca">Canada</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Europe">
              <NativeSelectOption value="gb">United Kingdom</NativeSelectOption>
              <NativeSelectOption value="de">Germany</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Asia Pacific">
              <NativeSelectOption value="jp">Japan</NativeSelectOption>
              <NativeSelectOption value="au">Australia</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
          <FieldDescription>Select where your primary team operates.</FieldDescription>
        </FieldContent>
      </Field>
    </div>
  ),
}

/** Compact select sizing for dense forms and inline settings layouts. */
export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: Default.render,
}

/** Disabled state for archived records or read-only workflow steps. */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: Default.render,
}

/** Invalid state with connected validation copy for error recovery. */
export const Invalid: Story = {
  args: {
    'id': 'billing-country',
    'aria-invalid': true,
    'aria-describedby': 'billing-country-error',
    'defaultValue': 'us',
  },
  render: (args) => (
    <div className="w-[22rem]">
      <Field data-invalid="true">
        <FieldLabel htmlFor={args.id}>Billing country</FieldLabel>
        <FieldContent>
          <NativeSelect {...args} className="w-full">
            <NativeSelectOptGroup label="North America">
              <NativeSelectOption value="us">United States</NativeSelectOption>
              <NativeSelectOption value="ca">Canada</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Europe">
              <NativeSelectOption value="gb">United Kingdom</NativeSelectOption>
              <NativeSelectOption value="de">Germany</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
          <FieldError id="billing-country-error">
            Choose the country tied to your payment method.
          </FieldError>
        </FieldContent>
      </Field>
    </div>
  ),
}

/** Composed country + timezone section for account onboarding and profile setup. */
export const CountryTimezoneSection: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div className="w-full max-w-xl rounded-lg border p-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="company-country">Company country</FieldLabel>
          <FieldContent>
            <NativeSelect
              id="company-country"
              name="companyCountry"
              defaultValue="us"
              className="w-full"
              onChange={fn()}
            >
              <NativeSelectOptGroup label="North America">
                <NativeSelectOption value="us">United States</NativeSelectOption>
                <NativeSelectOption value="ca">Canada</NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="Europe">
                <NativeSelectOption value="gb">United Kingdom</NativeSelectOption>
                <NativeSelectOption value="de">Germany</NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="Asia Pacific">
                <NativeSelectOption value="jp">Japan</NativeSelectOption>
                <NativeSelectOption value="au">Australia</NativeSelectOption>
              </NativeSelectOptGroup>
            </NativeSelect>
            <FieldDescription>Used for regional defaults and legal documents.</FieldDescription>
          </FieldContent>
        </Field>

        <Field>
          <FieldLabel htmlFor="company-timezone">Default timezone</FieldLabel>
          <FieldContent>
            <NativeSelect
              id="company-timezone"
              name="companyTimezone"
              defaultValue="america-new-york"
              className="w-full"
              onChange={fn()}
            >
              <NativeSelectOptGroup label="Americas">
                <NativeSelectOption value="america-new-york">
                  America/New_York (UTC-05:00)
                </NativeSelectOption>
                <NativeSelectOption value="america-los-angeles">
                  America/Los_Angeles (UTC-08:00)
                </NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="Europe">
                <NativeSelectOption value="europe-london">
                  Europe/London (UTC+00:00)
                </NativeSelectOption>
                <NativeSelectOption value="europe-berlin">
                  Europe/Berlin (UTC+01:00)
                </NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="Asia Pacific">
                <NativeSelectOption value="asia-tokyo">Asia/Tokyo (UTC+09:00)</NativeSelectOption>
                <NativeSelectOption value="australia-sydney">
                  Australia/Sydney (UTC+10:00)
                </NativeSelectOption>
              </NativeSelectOptGroup>
            </NativeSelect>
            <FieldDescription>
              Determines default timestamps for reports and scheduled jobs.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </div>
  ),
}
