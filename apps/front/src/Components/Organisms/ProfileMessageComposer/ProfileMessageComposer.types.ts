import type { FormEvent } from 'react'

import type { ProfileMessageErrorCode } from '@/Services/ProfileMessage'
import type { uploadEditorImage } from '@/Services/Uploads'

export type ProfileMessageComposerProps = {
  hasSession: boolean
  isProfileOwner: boolean
  canSendMessage: boolean
  content: string
  onContentChange: (value: string) => void
  canSubmitMessage: boolean
  isSendingMessage: boolean
  hasSendMessageError: boolean
  sendMessageErrorCode: ProfileMessageErrorCode | null
  onUploadImage: typeof uploadEditorImage
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>
  replyToName?: string
  onCancelReply?: () => void
}
