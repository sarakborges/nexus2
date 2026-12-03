import type { FormEventHandler, ReactNode } from 'react'

import type { uploadEditorImage } from '@/Services/Uploads'

export type RichTextComposerFormProps = {
  className: string
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onUploadImage: typeof uploadEditorImage
  imageButtonLabel: string
  imageUploadErrorLabel: string
  placeholder: string
  leadingContent?: ReactNode
  error?: ReactNode
  canSubmit: boolean
  isSubmitting: boolean
  cancelDisabled: boolean
  cancelLabel: string
  submitLabel: string
  submittingLabel?: string
  onCancel: () => void
  onSubmit: FormEventHandler<HTMLFormElement>
}
