import preview from '../../../.storybook/preview'
// import { INITIAL_VIEWPORTS, DEFAULT_VIEWPORT, MINIMAL_VIEWPORTS } from 'storybook/viewport'
// import type { Meta, StoryObj } from '@storybook/react'
// import { expect, userEvent, waitFor, within } from 'storybook/test'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#/components/accordion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#/components/card'
import { Button } from '#/components/button'
import { ArrowUpRightIcon } from 'lucide-react'

/**
 * A vertically stacked set of interactive headings that each reveal a section of content.
 */
// const meta = {
//   title: 'Components/Accordion',
//   // component: Accordion,
//   subcomponents: {
//     Accordion,
//     AccordionItem,
//     AccordionTrigger,
//     AccordionContent,
//   },
//   tags: ['autodocs'],
//   // argTypes: {
//   //   // multiple: {
//   //   //   control: 'boolean',
//   //   //   description: 'Allow multiple accordion items to be open',
//   //   // },
//   //   // disabled: {
//   //   //   control: 'boolean',
//   //   // },
//   // },
//   // args: {
//   //   // multiple: false,
//   //   // disabled: false,
//   // },

// } satisfies Meta<typeof Accordion>

const meta = preview.meta({
  title: 'Components/Accordion',
  // component: Accordion,
  subcomponents: {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  },
  // tags: ['autodocs'],
  // argTypes: {
  //   // multiple: {
  //   //   control: 'boolean',
  //   //   description: 'Allow multiple accordion items to be open',
  //   // },
  //   // disabled: {
  //   //   control: 'boolean',
  //   // },
  // },
  // args: {
  //   // multiple: false,
  //   // disabled: false,
  // },
})

export default meta

// type Story = StoryObj<typeof meta>

/**
 * The default behavior of the accordion allows only one item to be open.
 */
// export const Default: Story = {}

// // export const ShouldOnlyOpenOneWhenSingleType: Story = {
// //   name: 'when accordions are clicked, should open only one item at a time',
// //   args: {
// //     multiple: false,
// //   },
// //   tags: ['!dev', '!autodocs'],
// //   play: async ({ canvasElement }) => {
// //     const canvas = within(canvasElement)
// //     const accordions = await canvas.getAllByRole('button')
// //     const expandedCount = () =>
// //       accordions.filter((trigger) => trigger.getAttribute('aria-expanded') === 'true').length

// //     // Open the tabs one at a time
// //     for (const trigger of accordions) {
// //       await userEvent.click(trigger)
// //       await waitFor(() => {
// //         expect(expandedCount()).toBe(1)
// //       })
// //     }

// //     // Close the last opened tab
// //     await userEvent.click(accordions[accordions.length - 1]!)
// //     await waitFor(() => {
// //       expect(expandedCount()).toBe(0)
// //     })
// //   },
// // }

// // export const ShouldOpenAllWhenMultipleType: Story = {
// //   name: 'when accordions are clicked, should open all items one at a time',
// //   args: {
// //     multiple: true,
// //   },
// //   tags: ['!dev', '!autodocs'],
// //   play: async ({ canvasElement }) => {
// //     const canvas = within(canvasElement)
// //     const accordions = await canvas.getAllByRole('button')
// //     const expandedCount = () =>
// //       accordions.filter((trigger) => trigger.getAttribute('aria-expanded') === 'true').length

// //     // Open all tabs one at a time
// //     for (let i = 0; i < accordions.length; i++) {
// //       await userEvent.click(accordions[i]!)
// //       await waitFor(() => {
// //         expect(expandedCount()).toBe(i + 1)
// //       })
// //     }

// //     // Close all tabs one at a time
// //     for (let i = accordions.length - 1; i > 0; i--) {
// //       await userEvent.click(accordions[i]!)
// //       await waitFor(() => {
// //         expect(expandedCount()).toBe(i)
// //       })
// //     }

// //     // Close the last opened tab
// //     await userEvent.click(accordions[0]!)
// //     await waitFor(() => {
// //       expect(expandedCount()).toBe(0)
// //     })
// //   },
// // }

export const AccordionBasic = meta.story((args = {}) => {
  const items = [
    {
      value: 'item-1',
      trigger: 'Is it accessible?',
      content: `Yes. It adheres to the WAI-ARIA design pattern.\n${JSON.stringify({ ...args })}`,
    },
    {
      value: 'item-2',
      trigger: 'Is it styled?',
      content: "Yes. It comes with default styles that matches the other components' aesthetic.",
    },
    {
      value: 'item-3',
      trigger: 'Is it animated?',
      content: "Yes. It's animated by default, but you can disable it if you prefer.",
    },
  ]
  return (
    <Accordion type="single" collapsible className="mx-auto max-w-lg">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
})

export const AccordionMultiple = meta.story(() => {
  const items = [
    {
      value: 'item-1',
      trigger:
        'What are the key considerations when implementing a comprehensive enterprise-level authentication system?',
      content:
        "Implementing a robust enterprise authentication system requires careful consideration of multiple factors. This includes secure password hashing and storage, multi-factor authentication (MFA) implementation, session management, OAuth2 and SSO integration, regular security audits, rate limiting to prevent brute force attacks, and maintaining detailed audit logs. Additionally, you'll need to consider scalability, performance impact, and compliance with relevant data protection regulations such as GDPR or HIPAA.",
    },
    {
      value: 'item-2',
      trigger:
        'How does modern distributed system architecture handle eventual consistency and data synchronization across multiple regions?',
      content:
        "Modern distributed systems employ various strategies to maintain data consistency across regions. This often involves using techniques like CRDT (Conflict-Free Replicated Data Types), vector clocks, and gossip protocols. Systems might implement event sourcing patterns, utilize message queues for asynchronous updates, and employ sophisticated conflict resolution strategies. Popular solutions like Amazon's DynamoDB and Google's Spanner demonstrate different approaches to solving these challenges, balancing between consistency, availability, and partition tolerance as described in the CAP theorem.",
    },
  ]

  return (
    // <Example title="Multiple">
    <Accordion type="multiple" className="mx-auto max-w-lg">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    // </Example>
  )
})

export const AccordionWithBorders = meta.story(() => {
  const items = [
    {
      value: 'billing',
      trigger: 'How does billing work?',
      content:
        'We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members. There are no hidden fees or setup costs.',
    },
    {
      value: 'security',
      trigger: 'Is my data secure?',
      content:
        'Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols. We also offer optional two-factor authentication and single sign-on for enterprise customers.',
    },
    {
      value: 'integration',
      trigger: 'What integrations do you support?',
      content: (
        <>
          <p>
            We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and
            more. You can also build custom integrations using our REST API and webhooks.{' '}
          </p>
          <p>Our API documentation includes code examples in 10+ programming languages.</p>
        </>
      ),
    },
  ]

  return (
    // <Example title="With Borders">
    <Accordion
      type="single"
      collapsible
      className="mx-auto max-w-lg style-vega:gap-2 style-nova:gap-2 style-lyra:gap-2"
    >
      {items.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="style-vega:rounded-lg style-vega:border style-nova:rounded-lg style-nova:border style-lyra:border"
        >
          <AccordionTrigger className="font-medium style-vega:px-4 style-vega:text-sm style-nova:px-2.5 style-nova:text-sm style-lyra:px-2 style-lyra:text-xs style-maia:text-sm style-mira:text-xs style-luma:text-sm">
            {item.trigger}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground style-vega:px-4 style-nova:px-2.5 style-nova:text-sm style-lyra:px-2 style-lyra:text-xs style-maia:px-0 style-mira:px-0 style-luma:px-0">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    // </Example>
  )
})

export const AccordionInCard = meta.story(() => {
  const items = [
    {
      value: 'plans',
      trigger: 'What subscription plans do you offer?',
      content: (
        <>
          <p>
            We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and
            Enterprise ($99/month). Each plan includes increasing storage limits, API access,
            priority support, and team collaboration features.
          </p>
          <p>
            <a href="#">Annual billing is available</a> with a 20% discount. All plans include a
            14-day free trial with no credit card required.
          </p>
          <Button size="sm">
            View plans
            <ArrowUpRightIcon />
          </Button>
        </>
      ),
    },
    {
      value: 'billing',
      trigger: 'How does billing work?',
      content: (
        <>
          <p>
            Billing occurs automatically at the start of each billing cycle. We accept all major
            credit cards, PayPal, and ACH transfers for enterprise customers.
          </p>
          <p>
            You&apos;ll receive an invoice via email after each payment. You can update your payment
            method or billing information anytime in your account settings. Failed payments will
            trigger automated retry attempts and email notifications.
          </p>
        </>
      ),
    },
    {
      value: 'upgrade',
      trigger: 'Can I upgrade or downgrade my plan?',
      content: (
        <>
          <p>
            Yes, you can change your plan at any time. When upgrading, you&apos;ll be charged a
            prorated amount for the remainder of your billing cycle and immediately gain access to
            new features.
          </p>
          <p>
            When downgrading, the change takes effect at the end of your current billing period, and
            you&apos;ll retain access to premium features until then. No refunds are provided for
            downgrades.
          </p>
        </>
      ),
    },
    {
      value: 'cancel',
      trigger: 'How do I cancel my subscription?',
      content: (
        <>
          <p>
            You can cancel your subscription anytime from your account settings. There are no
            cancellation fees or penalties. Your access will continue until the end of your current
            billing period.
          </p>
          <p>
            After cancellation, your data is retained for 30 days in case you want to reactivate.
            You can export all your data before or after canceling. We&apos;d love to hear your
            feedback about why you&apos;re leaving.
          </p>
        </>
      ),
    },
    {
      value: 'refund',
      trigger: 'What is your refund policy?',
      content: (
        <>
          <p>
            We offer a 30-day money-back guarantee for new subscriptions. If you&apos;re not
            satisfied within the first 30 days, contact our support team for a full refund.
          </p>
          <p>
            After 30 days, we don&apos;t provide refunds for partial billing periods, but you can
            cancel anytime to avoid future charges. Enterprise customers have custom refund terms
            outlined in their contracts.
          </p>
        </>
      ),
    },
  ]

  return (
    // <Example title="In Card">
    <Card className="mx-auto w-full max-w-lg gap-4">
      <CardHeader>
        <CardTitle>Subscription & Billing</CardTitle>
        <CardDescription>Common questions about your account, plans, and payments</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion
          type="single"
          collapsible
          defaultValue="plans"
          className="style-maia:rounded-md style-mira:rounded-md"
        >
          {items.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.trigger}</AccordionTrigger>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
    // </Example>
  )
})

export const AccordionWithDisabled = meta.story(() => {
  const items = [
    {
      value: 'item-1',
      trigger: 'Can I access my account history?',
      content:
        'Yes, you can view your complete account history including all transactions, plan changes, and support tickets in the Account History section of your dashboard.',
      disabled: false,
    },
    {
      value: 'item-2',
      trigger: 'Premium feature information',
      content:
        'This section contains information about premium features. Upgrade your plan to access this content.',
      disabled: true,
    },
    {
      value: 'item-3',
      trigger: 'How do I update my email address?',
      content:
        "You can update your email address in your account settings. You'll receive a verification email at your new address to confirm the change.",
      disabled: false,
    },
  ]

  return (
    // <Example title="With Disabled">
    <Accordion
      type="single"
      collapsible
      className="mx-auto max-w-lg overflow-hidden style-vega:rounded-lg style-nova:rounded-lg style-lyra:rounded-none style-maia:rounded-lg style-mira:rounded-lg style-luma:rounded-xl style-sera:rounded-none"
    >
      {items.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          className="p-1 data-open:bg-muted/50 style-sera:p-0"
        >
          <AccordionTrigger className="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2 style-sera:px-4">
            {item.trigger}
          </AccordionTrigger>
          <AccordionContent className="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2 style-sera:px-4">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    // </Example>
  )
})
