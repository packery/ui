import type { Meta, StoryObj } from '@storybook/react'

import {
  PromoBanner,
  PromoBannerAction,
  PromoBannerClose,
  PromoBannerContent,
  PromoBannerDescription,
  PromoBannerTimer,
  PromoBannerTitle,
  PromoBanners,
  PromoCoupon,
  PromoCouponCode,
  PromoCouponCopy,
} from '#/elements/commerce/promo-banners'

const meta: Meta<typeof PromoBanners> = {
  title: 'Elements/Commerce/PromoBanners',
  component: PromoBanners,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof PromoBanners>

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const DefaultBanner: Story = {
  render: () => (
    <PromoBanners>
      <PromoBanner variant="default">
        <PromoBannerContent>
          <PromoBannerTitle>🔥 Oferta relâmpago</PromoBannerTitle>
          <PromoBannerDescription>
            Aproveite até 50% de desconto em produtos selecionados.
          </PromoBannerDescription>
        </PromoBannerContent>
        <PromoBannerAction>Ver ofertas</PromoBannerAction>
      </PromoBanner>
    </PromoBanners>
  ),
}

export const GradientBanner: Story = {
  render: () => (
    <PromoBanners>
      <PromoBanner variant="gradient">
        <PromoBannerContent>
          <PromoBannerTitle>🚀 Lançamento exclusivo</PromoBannerTitle>
          <PromoBannerDescription>
            Seja um dos primeiros a testar os novos produtos da coleção.
          </PromoBannerDescription>
        </PromoBannerContent>
        <PromoBannerAction>Saiba mais</PromoBannerAction>
      </PromoBanner>
    </PromoBanners>
  ),
}

export const BannerWithTimer: Story = {
  render: () => {
    const expiresAt = new Date(Date.now() + 3_600_000) // 1 hour from now

    return (
      <PromoBanners>
        <PromoBanner variant="accent">
          <PromoBannerContent>
            <PromoBannerTitle>⏳ Última chance</PromoBannerTitle>
            <PromoBannerDescription>
              Esta promoção termina em breve. Não perca!
            </PromoBannerDescription>
          </PromoBannerContent>
          <PromoBannerTimer expiresAt={expiresAt} className="mt-3" />
          <PromoBannerAction>Comprar agora</PromoBannerAction>
        </PromoBanner>
      </PromoBanners>
    )
  },
}

export const CouponWithCopy: Story = {
  render: () => (
    <PromoBanners>
      <PromoBanner variant="subtle">
        <PromoBannerContent>
          <PromoBannerTitle>🎁 Cupom de desconto</PromoBannerTitle>
          <PromoBannerDescription>
            Use o cupom abaixo para ganhar 15% na sua próxima compra.
          </PromoBannerDescription>
        </PromoBannerContent>
        <PromoCoupon
          code="PACK15OFF"
          description="15% de desconto em todo o site"
          className="mt-4"
        />
      </PromoBanner>
    </PromoBanners>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <PromoBanners>
      {(['default', 'subtle', 'accent', 'gradient'] as const).map((variant) => (
        <PromoBanner key={variant} variant={variant}>
          <PromoBannerContent>
            <PromoBannerTitle>Variante: {variant}</PromoBannerTitle>
            <PromoBannerDescription>
              Exemplo de banner com a variante <PromoCouponCode code={variant} />.
            </PromoBannerDescription>
          </PromoBannerContent>
          <PromoBannerAction>Ver mais</PromoBannerAction>
        </PromoBanner>
      ))}
    </PromoBanners>
  ),
}

export const StandaloneCoupon: Story = {
  render: () => (
    <div style={{ maxWidth: 380 }}>
      <PromoCoupon code="WELCOME2026" description="R$20 OFF na primeira compra" />
    </div>
  ),
}
