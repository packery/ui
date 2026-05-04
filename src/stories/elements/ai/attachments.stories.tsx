import preview from '#/.storybook/preview'
import {
  Attachment,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from '#/elements/ai/attachments'
import { memo, useCallback, useState } from 'react'

const meta = preview.meta({
  title: 'Elements/Ai/Attachments',
})

export default meta

const initialAttachments = [
  {
    filename: 'mountain-landscape.jpg',
    id: 'id-1',
    mediaType: 'image/jpeg',
    type: 'file' as const,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
  },
  {
    filename: 'ocean-sunset.jpg',
    id: 'id-2',
    mediaType: 'image/jpeg',
    type: 'file' as const,
    url: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400&h=400&fit=crop',
  },
  {
    filename: 'document.pdf',
    id: 'id-3',
    mediaType: 'application/pdf',
    type: 'file' as const,
    url: '',
  },
  {
    filename: 'video.mp4',
    id: 'id-4',
    mediaType: 'video/mp4',
    type: 'file' as const,
    url: '',
  },
]

interface AttachmentItemProps {
  attachment: (typeof initialAttachments)[0]
  onRemove: (id: string) => void
}

const AttachmentItem = memo(({ attachment, onRemove }: AttachmentItemProps) => {
  const handleRemove = useCallback(() => onRemove(attachment.id), [onRemove, attachment.id])
  return (
    <Attachment data={attachment} onRemove={handleRemove}>
      <AttachmentPreview />
      <AttachmentRemove />
    </Attachment>
  )
})

export const Default = meta.story(() => {
  const [attachments, setAttachments] = useState(initialAttachments)

  const handleRemove = useCallback((id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id))
  }, [])

  return (
    <div className="flex items-center justify-center p-8">
      <Attachments variant="grid">
        {attachments.map((attachment) => (
          <AttachmentItem attachment={attachment} key={attachment.id} onRemove={handleRemove} />
        ))}
      </Attachments>
    </div>
  )
})

// export const Range = meta.story(() => <Slider defaultValue={[25, 75]} max={100} className="w-75" />)

// export const WithSteps = meta.story(() => (
//   <Slider defaultValue={[50]} max={100} step={10} className="w-75" />
// ))

// export const Disabled = meta.story(() => (
//   <Slider defaultValue={[50]} max={100} disabled className="w-75" />
// ))
