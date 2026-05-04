import type { Meta, StoryObj } from '@storybook/react'

import {
  type ProductImage,
  ProductGallery,
  ProductGalleryFullscreen,
  ProductGalleryMain,
  ProductGalleryThumbnail,
  ProductGalleryThumbnails,
  ProductGalleryZoom,
} from '#/elements/commerce/product-gallery'

const meta: Meta<typeof ProductGallery> = {
  title: 'Elements/Commerce/ProductGallery',
  component: ProductGallery,
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof ProductGallery>

const sampleImages: ProductImage[] = [
  { id: '1', url: 'https://placehold.co/800x800/111/fff?text=Front', alt: 'Front view' },
  { id: '2', url: 'https://placehold.co/800x800/333/fff?text=Back', alt: 'Back view' },
  { id: '3', url: 'https://placehold.co/800x800/555/fff?text=Side', alt: 'Side view' },
  { id: '4', url: 'https://placehold.co/800x800/777/fff?text=Detail', alt: 'Detail view' },
]

export const Default: Story = {
  name: 'Default',
  render: () => (
    <div className="mx-auto max-w-md">
      <ProductGallery images={sampleImages}>
        <div className="group relative">
          <ProductGalleryMain />
          <ProductGalleryZoom />
          <ProductGalleryFullscreen className="absolute top-2 right-2 z-10" />
        </div>
        <ProductGalleryThumbnails>
          {sampleImages.map((_, index) => (
            <ProductGalleryThumbnail key={index} index={index} />
          ))}
        </ProductGalleryThumbnails>
      </ProductGallery>
    </div>
  ),
}

const singleImage: ProductImage[] = [
  { id: '1', url: 'https://placehold.co/800x800/222/fff?text=Product', alt: 'Product' },
]

export const SingleImage: Story = {
  name: 'Single Image',
  render: () => (
    <div className="mx-auto max-w-md">
      <ProductGallery images={singleImage}>
        <ProductGalleryMain />
        <ProductGalleryThumbnails>
          {singleImage.map((_, index) => (
            <ProductGalleryThumbnail key={index} index={index} />
          ))}
        </ProductGalleryThumbnails>
      </ProductGallery>
    </div>
  ),
}

export const WithFullscreen: Story = {
  name: 'With Fullscreen',
  render: () => (
    <div className="mx-auto max-w-md">
      <ProductGallery images={sampleImages}>
        <div className="group relative">
          <ProductGalleryMain />
          <ProductGalleryZoom />
          <ProductGalleryFullscreen className="absolute top-2 right-2 z-10" />
        </div>
      </ProductGallery>
    </div>
  ),
}
