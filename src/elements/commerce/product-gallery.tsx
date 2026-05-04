'use client'

import { Button } from '#/components/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '#/components/carousel'
import { Dialog, DialogContent, DialogTrigger } from '#/components/dialog'
import { cn } from '#/lib/utils'
import { Maximize2Icon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { createContext, memo, useContext, useMemo, useState } from 'react'

export interface ProductImage {
  id: string
  url: string
  alt: string
  width?: number
  height?: number
}

interface ProductGalleryContextValue {
  images: ProductImage[]
  activeIndex: number
  setActiveIndex: (index: number) => void
}

const ProductGalleryContext = createContext<ProductGalleryContextValue | null>(null)

export const useProductGallery = () => {
  const ctx = useContext(ProductGalleryContext)
  if (!ctx) {
    throw new Error('ProductGallery components must be used within ProductGallery')
  }
  return ctx
}

export type ProductGalleryProps = ComponentProps<'div'> & {
  images: ProductImage[]
  defaultIndex?: number
}

export const ProductGallery = memo(
  ({ className, images, defaultIndex = 0, children, ...props }: ProductGalleryProps) => {
    const [activeIndex, setActiveIndex] = useState(defaultIndex)

    const contextValue = useMemo(
      () => ({ images, activeIndex, setActiveIndex }),
      [images, activeIndex],
    )

    return (
      <ProductGalleryContext.Provider value={contextValue}>
        <div
          data-slot="product-gallery"
          className={cn('flex flex-col gap-4', className)}
          {...props}
        >
          {children}
        </div>
      </ProductGalleryContext.Provider>
    )
  },
)

export const ProductGalleryMain = ({ className, ...props }: ComponentProps<'div'>) => {
  const { images, activeIndex } = useProductGallery()
  const activeImage = images[activeIndex]

  return (
    <div
      data-slot="product-gallery-main"
      className={cn('relative aspect-square overflow-hidden rounded-lg bg-muted', className)}
      {...props}
    >
      {activeImage ? (
        <img
          src={activeImage.url}
          alt={activeImage.alt}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-150"
        />
      ) : null}
    </div>
  )
}

export const ProductGalleryThumbnails = ({
  className,
  children,
  ...props
}: ComponentProps<'div'>) => (
  <div
    data-slot="product-gallery-thumbnails"
    className={cn('flex flex-row gap-2 overflow-x-auto', className)}
    {...props}
  >
    {children}
  </div>
)

export type ProductGalleryThumbnailProps = ComponentProps<'button'> & {
  index: number
}

export const ProductGalleryThumbnail = ({
  className,
  index,
  ...props
}: ProductGalleryThumbnailProps) => {
  const { images, activeIndex, setActiveIndex } = useProductGallery()
  const image = images[index]
  const isActive = activeIndex === index

  if (!image) return null

  return (
    <button
      type="button"
      data-slot="product-gallery-thumbnail"
      className={cn(
        'relative aspect-square w-16 shrink-0 overflow-hidden rounded-md border-2 border-transparent transition-all hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isActive && 'ring-2 ring-primary border-primary',
        className,
      )}
      onClick={() => setActiveIndex(index)}
      {...props}
    >
      <img src={image.url} alt={image.alt} className="h-full w-full object-cover" />
    </button>
  )
}

export const ProductGalleryZoom = ({ className, ...props }: ComponentProps<'div'>) => {
  const { images, activeIndex } = useProductGallery()
  const activeImage = images[activeIndex]

  return (
    <div
      data-slot="product-gallery-zoom"
      className={cn(
        'pointer-events-none absolute inset-0 z-10 hidden items-center justify-center bg-background/80 opacity-0 transition-opacity duration-200 group-hover:flex group-hover:opacity-100',
        className,
      )}
      {...props}
    >
      {activeImage ? (
        <img
          src={activeImage.url}
          alt={activeImage.alt}
          className="max-h-full max-w-full scale-150 object-contain"
        />
      ) : null}
    </div>
  )
}

export const ProductGalleryFullscreen = ({
  className,
  children,
  ...props
}: ComponentProps<typeof Button>) => {
  const { images } = useProductGallery()
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          data-slot="product-gallery-fullscreen"
          variant="ghost"
          size="icon-sm"
          className={cn(className)}
          aria-label="Open fullscreen gallery"
          {...props}
        >
          {children ?? <Maximize2Icon />}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl" showCloseButton={false}>
        <Carousel>
          <CarouselContent>
            {images.map((img) => (
              <CarouselItem key={img.id}>
                <div className="flex items-center justify-center aspect-square sm:aspect-video">
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </DialogContent>
    </Dialog>
  )
}
