import type { Meta, StoryObj } from '@storybook/react'

import { CartProvider } from '#/elements/commerce/cart'
import {
  StoreFooter,
  StoreFooterBottom,
  StoreFooterSection,
  StoreHeader,
  StoreHeaderActions,
  StoreHeaderCartTrigger,
  StoreHeaderLogo,
  StoreHeaderMobileMenu,
  StoreHeaderSearch,
  StoreLayout,
  StoreNavigation,
  StoreNavigationItem,
  StoreNavigationSub,
} from '#/elements/commerce/store-layout'

const meta: Meta<typeof StoreLayout> = {
  title: 'Elements/Commerce/StoreLayout',
  component: StoreLayout,
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj<typeof StoreLayout>

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

const categories = [
  {
    label: 'Masculino',
    href: '#',
    sub: [
      { label: 'Camisetas', href: '#' },
      { label: 'Calças', href: '#' },
      { label: 'Tênis', href: '#' },
    ],
  },
  {
    label: 'Feminino',
    href: '#',
    sub: [
      { label: 'Vestidos', href: '#' },
      { label: 'Blusas', href: '#' },
      { label: 'Saias', href: '#' },
    ],
  },
  { label: 'Acessórios', href: '#' },
  { label: 'Novidades', href: '#' },
  { label: 'Ofertas', href: '#' },
]

const footerSections = [
  {
    title: 'Atendimento',
    links: [
      { label: 'Central de Ajuda', href: '#' },
      { label: 'Trocas e Devoluções', href: '#' },
      { label: 'Política de Entrega', href: '#' },
      { label: 'Fale Conosco', href: '#' },
    ],
  },
  {
    title: 'Institucional',
    links: [
      { label: 'Sobre Nós', href: '#' },
      { label: 'Trabalhe Conosco', href: '#' },
      { label: 'Política de Privacidade', href: '#' },
      { label: 'Termos de Uso', href: '#' },
    ],
  },
  {
    title: 'Minha Conta',
    links: [
      { label: 'Meus Pedidos', href: '#' },
      { label: 'Meus Favoritos', href: '#' },
      { label: 'Meus Dados', href: '#' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <StoreLayout>
      <StoreHeader>
        <StoreHeaderLogo href="#">Minha Loja</StoreHeaderLogo>
        <StoreNavigation>
          {categories.map((cat) =>
            cat.sub ? (
              <StoreNavigationItem key={cat.label} href={cat.href}>
                {cat.label}
                <StoreNavigationSub>
                  {cat.sub.map((sub) => (
                    <div
                      key={sub.label}
                      className="px-2 py-1.5 text-sm hover:bg-accent cursor-pointer rounded-sm"
                    >
                      {sub.label}
                    </div>
                  ))}
                </StoreNavigationSub>
              </StoreNavigationItem>
            ) : (
              <StoreNavigationItem key={cat.label} href={cat.href}>
                {cat.label}
              </StoreNavigationItem>
            ),
          )}
        </StoreNavigation>
        <StoreHeaderSearch>
          <input
            placeholder="Buscar produtos..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </StoreHeaderSearch>
        <StoreHeaderActions>
          <StoreHeaderCartTrigger />
        </StoreHeaderActions>
        <StoreHeaderMobileMenu>
          <div className="flex flex-col gap-2 p-4">
            {categories.map((cat) => (
              <a key={cat.label} href={cat.href} className="text-sm font-medium hover:text-primary">
                {cat.label}
              </a>
            ))}
          </div>
        </StoreHeaderMobileMenu>
      </StoreHeader>

      <main className="flex-1 p-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-2xl font-bold">Produtos em Destaque</h1>
          <p className="mt-2 text-muted-foreground">Conteúdo da página vai aqui.</p>
        </div>
      </main>

      <StoreFooter>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {footerSections.map((section) => (
            <StoreFooterSection key={section.title} title={section.title} links={section.links} />
          ))}
        </div>
        <StoreFooterBottom>
          &copy; {new Date().getFullYear()} Minha Loja. Todos os direitos reservados.
        </StoreFooterBottom>
      </StoreFooter>
    </StoreLayout>
  ),
}

export const WithCartIntegration: Story = {
  render: () => (
    <CartProvider>
      <StoreLayout>
        <StoreHeader>
          <StoreHeaderLogo href="#">Minha Loja</StoreHeaderLogo>
          <StoreNavigation>
            {categories.map((cat) => (
              <StoreNavigationItem key={cat.label} href={cat.href}>
                {cat.label}
              </StoreNavigationItem>
            ))}
          </StoreNavigation>
          <StoreHeaderActions>
            <StoreHeaderCartTrigger />
          </StoreHeaderActions>
        </StoreHeader>

        <main className="flex-1 p-8">
          <h1 className="text-2xl font-bold">Com Carrinho</h1>
        </main>

        <StoreFooter>
          <StoreFooterSection title="Links" links={footerSections[0]!.links} />
          <StoreFooterBottom>&copy; {new Date().getFullYear()} Minha Loja.</StoreFooterBottom>
        </StoreFooter>
      </StoreLayout>
    </CartProvider>
  ),
}
