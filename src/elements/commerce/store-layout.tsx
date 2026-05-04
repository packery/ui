'use client'

import { Badge } from '#/components/badge'
import { Button } from '#/components/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '#/components/dropdown-menu'
import { Input } from '#/components/input'
import { Separator } from '#/components/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '#/components/sheet'
import { cn } from '#/lib/utils'
import {
  ChevronDownIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
} from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useContext, useMemo, useState } from 'react'

import { useCart } from './cart'

// ---------------------------------------------------------------------------
// StoreLayoutContext
// ---------------------------------------------------------------------------

interface StoreLayoutContextValue {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
}

const StoreLayoutContext = createContext<StoreLayoutContextValue | null>(null)

export const useStoreLayout = () => {
  const ctx = useContext(StoreLayoutContext)
  if (!ctx) throw new Error('StoreLayout components must be used within StoreLayout')
  return ctx
}

// ---------------------------------------------------------------------------
// useCartSafe — falls back to 0 when no CartProvider is present
// ---------------------------------------------------------------------------

function useSafeCartItemCount(): number {
  try {
    const { itemCount } = useCart()
    return itemCount
  } catch {
    return 0
  }
}

// ---------------------------------------------------------------------------
// StoreLayout
// ---------------------------------------------------------------------------

export type StoreLayoutProps = ComponentProps<'div'>

export const StoreLayout = memo(({ className, children, ...props }: StoreLayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const value = useMemo<StoreLayoutContextValue>(
    () => ({ mobileMenuOpen, setMobileMenuOpen, searchOpen, setSearchOpen }),
    [mobileMenuOpen, searchOpen],
  )

  return (
    <StoreLayoutContext.Provider value={value}>
      <div
        data-slot="store-layout"
        className={cn('min-h-screen flex flex-col', className)}
        {...props}
      >
        {children}
      </div>
    </StoreLayoutContext.Provider>
  )
})

// ---------------------------------------------------------------------------
// StoreHeader
// ---------------------------------------------------------------------------

export type StoreHeaderProps = ComponentProps<'header'>

export const StoreHeader = ({ className, children, ...props }: StoreHeaderProps) => {
  return (
    <header
      data-slot="store-header"
      className={cn(
        'sticky top-0 z-50 bg-background border-b',
        'flex items-center gap-4 px-4 h-14',
        className,
      )}
      {...props}
    >
      {children}
    </header>
  )
}

// ---------------------------------------------------------------------------
// StoreHeaderLogo
// ---------------------------------------------------------------------------

export type StoreHeaderLogoProps = ComponentProps<'a'>

export const StoreHeaderLogo = ({
  className,
  children,
  href = '/',
  ...props
}: StoreHeaderLogoProps) => {
  return (
    <a
      data-slot="store-header-logo"
      href={href}
      className={cn(
        'text-lg font-bold tracking-tight hover:opacity-80 transition-opacity shrink-0',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}

// ---------------------------------------------------------------------------
// StoreHeaderSearch
// ---------------------------------------------------------------------------

export type StoreHeaderSearchProps = ComponentProps<'div'>

export const StoreHeaderSearch = ({ className, children, ...props }: StoreHeaderSearchProps) => {
  return (
    <div
      data-slot="store-header-search"
      className={cn('relative flex-1 max-w-md', className)}
      {...props}
    >
      {children ?? (
        <div className="relative">
          <SearchIcon className="absolute inset-y-0 left-2.5 my-auto size-4 text-muted-foreground" />
          <Input placeholder="Buscar produtos..." className="pl-8 h-8 text-sm" />
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// StoreHeaderActions
// ---------------------------------------------------------------------------

export type StoreHeaderActionsProps = ComponentProps<'div'>

export const StoreHeaderActions = ({ className, children, ...props }: StoreHeaderActionsProps) => {
  return (
    <div
      data-slot="store-header-actions"
      className={cn('flex items-center gap-1 ml-auto shrink-0', className)}
      {...props}
    >
      {children ?? (
        <>
          <Button variant="ghost" size="icon-sm" aria-label="Conta">
            <UserIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Favoritos">
            <HeartIcon />
          </Button>
          <StoreHeaderCartTrigger />
        </>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// StoreHeaderCartTrigger
// ---------------------------------------------------------------------------

export type StoreHeaderCartTriggerProps = ComponentProps<typeof Button>

export const StoreHeaderCartTrigger = ({
  className,
  children,
  ...props
}: StoreHeaderCartTriggerProps) => {
  const itemCount = useSafeCartItemCount()

  return (
    <Button
      data-slot="store-header-cart-trigger"
      variant="ghost"
      size="icon-sm"
      className={cn('relative', className)}
      aria-label="Carrinho"
      {...props}
    >
      {children ?? <ShoppingCartIcon />}
      {itemCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-1 -right-1 flex size-4.5 items-center justify-center rounded-full p-0 text-[10px] leading-none"
        >
          {itemCount > 99 ? '99+' : itemCount}
        </Badge>
      )}
    </Button>
  )
}

// ---------------------------------------------------------------------------
// StoreHeaderMobileMenu
// ---------------------------------------------------------------------------

export type StoreHeaderMobileMenuProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  className?: string
  triggerClassName?: string
  children?: ReactNode
}

export const StoreHeaderMobileMenu = ({
  className,
  children,
  triggerClassName,
  ...props
}: StoreHeaderMobileMenuProps) => {
  return (
    <Sheet {...props}>
      <SheetTrigger asChild>
        <Button
          data-slot="store-header-mobile-menu"
          variant="ghost"
          size="icon-sm"
          className={cn('md:hidden', triggerClassName)}
          aria-label="Abrir menu"
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className={cn('w-72', className)}>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        {children ?? (
          <div className="flex flex-col gap-1 p-4 pt-0">
            <a href="#" className="rounded-md px-2 py-1.5 text-sm font-medium hover:bg-muted">
              Masculino
            </a>
            <a href="#" className="rounded-md px-2 py-1.5 text-sm font-medium hover:bg-muted">
              Feminino
            </a>
            <a href="#" className="rounded-md px-2 py-1.5 text-sm font-medium hover:bg-muted">
              Acessórios
            </a>
            <Separator className="my-2" />
            <a href="#" className="rounded-md px-2 py-1.5 text-sm hover:bg-muted">
              Minha Conta
            </a>
            <a href="#" className="rounded-md px-2 py-1.5 text-sm hover:bg-muted">
              Favoritos
            </a>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

// ---------------------------------------------------------------------------
// StoreNavigation
// ---------------------------------------------------------------------------

export type StoreNavigationProps = ComponentProps<'nav'>

export const StoreNavigation = ({ className, children, ...props }: StoreNavigationProps) => {
  return (
    <nav
      data-slot="store-navigation"
      className={cn('hidden md:flex items-center gap-6', className)}
      {...props}
    >
      {children}
    </nav>
  )
}

// ---------------------------------------------------------------------------
// StoreNavigationItem
// ---------------------------------------------------------------------------

export type StoreNavigationItemProps = ComponentProps<'a'> & {
  active?: boolean
}

export const StoreNavigationItem = ({
  className,
  children,
  active,
  href = '#',
  ...props
}: StoreNavigationItemProps) => {
  return (
    <a
      data-slot="store-navigation-item"
      href={href}
      className={cn(
        'text-sm font-medium transition-colors hover:text-primary',
        'flex items-center gap-1',
        active && 'text-primary',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}

// ---------------------------------------------------------------------------
// StoreNavigationSub
// ---------------------------------------------------------------------------

export type StoreNavigationSubProps = ComponentProps<typeof DropdownMenuContent> & {
  label?: string
}

export const StoreNavigationSub = ({
  className,
  children,
  label = 'Categorias',
  ...props
}: StoreNavigationSubProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronDownIcon className="size-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        data-slot="store-navigation-sub"
        className={cn('w-48', className)}
        align="start"
        {...props}
      >
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ---------------------------------------------------------------------------
// StoreFooter
// ---------------------------------------------------------------------------

export type StoreFooterProps = ComponentProps<'footer'>

export const StoreFooter = ({ className, children, ...props }: StoreFooterProps) => {
  return (
    <footer
      data-slot="store-footer"
      className={cn('mt-auto bg-muted border-t', className)}
      {...props}
    >
      <div className="mx-auto max-w-7xl px-4 py-8">{children}</div>
    </footer>
  )
}

// ---------------------------------------------------------------------------
// StoreFooterSection
// ---------------------------------------------------------------------------

export type StoreFooterSectionProps = ComponentProps<'div'> & {
  title: string
  links?: { label: string; href: string }[]
}

export const StoreFooterSection = ({
  className,
  title,
  links,
  children,
  ...props
}: StoreFooterSectionProps) => {
  return (
    <div
      data-slot="store-footer-section"
      className={cn('flex flex-col gap-3', className)}
      {...props}
    >
      <h3 className="text-sm font-semibold">{title}</h3>
      {children ?? (
        <ul className="flex flex-col gap-2">
          {links?.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// StoreFooterBottom
// ---------------------------------------------------------------------------

export type StoreFooterBottomProps = ComponentProps<'div'>

export const StoreFooterBottom = ({ className, children, ...props }: StoreFooterBottomProps) => {
  return (
    <div
      data-slot="store-footer-bottom"
      className={cn('border-t py-4 text-center text-muted-foreground text-sm', className)}
      {...props}
    >
      {children}
    </div>
  )
}
