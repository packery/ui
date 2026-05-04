import type { Meta, StoryObj } from '@storybook/react'

import {
  ApiKeyCreate,
  ApiKeyItem,
  ApiKeyList,
  ApiKeyManager,
  ApiKeyRevoke,
  WebhookItem,
  WebhookList,
  WebhookManager,
} from '#/elements/saas/api-keys'
import type { ApiKey, Webhook } from '#/elements/saas/api-keys'

const meta: Meta<typeof ApiKeyManager> = {
  title: 'Elements/Saas/ApiKeys',
  component: ApiKeyManager,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof ApiKeyManager>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const sampleKeys: ApiKey[] = [
  {
    id: '1',
    name: 'Production',
    prefix: 'sk_live_',
    createdAt: new Date('2025-01-15'),
    lastUsedAt: new Date(Date.now() - 1000 * 60 * 30),
    scopes: ['read', 'write'],
  },
  {
    id: '2',
    name: 'Staging',
    prefix: 'sk_test_',
    createdAt: new Date('2025-03-10'),
    lastUsedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    expiresAt: new Date('2026-03-10'),
    scopes: ['read', 'write', 'delete'],
  },
  {
    id: '3',
    name: 'CI/CD Pipeline',
    prefix: 'sk_ci_',
    createdAt: new Date('2025-06-01'),
    scopes: ['read'],
  },
]

const sampleWebhooks: Webhook[] = [
  {
    id: 'w1',
    url: 'https://api.example.com/webhooks/payments',
    events: ['payment.created', 'payment.completed', 'payment.failed'],
    active: true,
    lastDeliveryAt: new Date(Date.now() - 1000 * 60 * 5),
    lastDeliveryStatus: 'success',
  },
  {
    id: 'w2',
    url: 'https://api.example.com/webhooks/users',
    events: ['user.created', 'user.updated', 'user.deleted'],
    active: false,
    lastDeliveryAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    lastDeliveryStatus: 'failed',
  },
]

// ---------------------------------------------------------------------------
// No-op handlers
// ---------------------------------------------------------------------------

const noop = {
  onCreateKey: (name: string, scopes: string[]) =>
    alert(`Key created: "${name}" with scopes [${scopes.join(', ')}]`),
  onRevokeKey: (id: string) => alert(`Key revoked: ${id}`),
  onCreateWebhook: (url: string, events: string[]) =>
    alert(`Webhook created: ${url} listening for [${events.join(', ')}]`),
  onDeleteWebhook: (id: string) => alert(`Webhook deleted: ${id}`),
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <ApiKeyManager
      keys={sampleKeys}
      webhooks={sampleWebhooks}
      {...noop}
      className="mx-auto max-w-4xl py-12"
    >
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">API Keys</h2>
            <p className="text-sm text-muted-foreground">
              Manage API keys for authenticating with the API.
            </p>
          </div>
          <ApiKeyCreate />
        </div>
        <ApiKeyList>
          {sampleKeys.map((key) => (
            <ApiKeyItem key={key.id} apiKey={key} />
          ))}
        </ApiKeyList>
      </section>

      <section>
        <WebhookManager>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Webhooks</h2>
              <p className="text-sm text-muted-foreground">
                Receive event notifications at your endpoints.
              </p>
            </div>
          </div>
          <WebhookList>
            {sampleWebhooks.map((webhook) => (
              <WebhookItem key={webhook.id} webhook={webhook} />
            ))}
          </WebhookList>
        </WebhookManager>
      </section>
    </ApiKeyManager>
  ),
}

export const CreateKeyFlow: Story = {
  render: () => (
    <ApiKeyManager
      keys={sampleKeys}
      webhooks={sampleWebhooks}
      {...noop}
      className="mx-auto max-w-4xl py-12"
    >
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">API Keys</h2>
            <p className="text-sm text-muted-foreground">
              Click &quot;Create API Key&quot; to open the dialog.
            </p>
          </div>
          <ApiKeyCreate>Create API Key</ApiKeyCreate>
        </div>
        <ApiKeyList>
          {sampleKeys.map((key) => (
            <ApiKeyItem key={key.id} apiKey={key} />
          ))}
        </ApiKeyList>
      </section>
    </ApiKeyManager>
  ),
}

export const WebhooksOnly: Story = {
  render: () => (
    <ApiKeyManager
      keys={[]}
      webhooks={sampleWebhooks}
      {...noop}
      className="mx-auto max-w-4xl py-12"
    >
      <WebhookManager>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Webhooks</h2>
          <p className="text-sm text-muted-foreground">
            Manage webhook endpoints for event notifications.
          </p>
        </div>
        <WebhookList>
          {sampleWebhooks.map((webhook) => (
            <WebhookItem key={webhook.id} webhook={webhook} />
          ))}
        </WebhookList>
      </WebhookManager>
    </ApiKeyManager>
  ),
}

export const RevokeConfirmation: Story = {
  render: () => (
    <ApiKeyManager
      keys={sampleKeys}
      webhooks={sampleWebhooks}
      {...noop}
      className="mx-auto max-w-4xl py-12"
    >
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">API Keys</h2>
          <p className="text-sm text-muted-foreground">Click the trash icon to revoke a key.</p>
        </div>
        <ApiKeyList>
          {sampleKeys.map((key) => (
            <ApiKeyItem key={key.id} apiKey={key} />
          ))}
        </ApiKeyList>
      </section>
    </ApiKeyManager>
  ),
}
