import type {
  AuthSession,
  Profile,
  ProfileMessagesPageData,
  Relationship
} from '@nexus/common'
import type { UseQueryResult } from '@tanstack/react-query'

import type { Dispatch, FormEvent, SetStateAction } from 'react'

import type { ProfileMessageViewModel } from '@/Components/Organisms/ProfileMessageList/ProfileMessageList.types'
import type { useUrlPagination } from '@/Hooks/useUrlPagination'
import type { ProfileMessageErrorCode } from '@/Services/ProfileMessage'
import type { uploadEditorImage } from '@/Services/Uploads'

export type UseProfileMessagesPageResult = {
  requestedUrl: string
  session: AuthSession | null
  isAuthInitialized: boolean
  page: number
  pageSize: number
  query: string
  sort: ReturnType<typeof useUrlPagination>['sort']
  setQuery: ReturnType<typeof useUrlPagination>['setQuery']
  setSort: ReturnType<typeof useUrlPagination>['setSort']
  setPage: ReturnType<typeof useUrlPagination>['setPage']
  content: string
  setContent: Dispatch<SetStateAction<string>>
  replyTo: Profile | null
  handleCancelReply: () => void
  messageTab: 'all' | 'favorites'
  handleMessageTabChange: (tab: string) => void
  profileMessagesPageQuery: UseQueryResult<ProfileMessagesPageData>
  profile: Profile | null | undefined
  viewerRelationship: Relationship | null
  typeCompatibility: {
    isChecking: boolean
    isCompatible: boolean
    canInteract: boolean
  }
  isProfileOwner: boolean
  totalItems: number
  messageItems: ProfileMessageViewModel[]
  handleDeleteMessage: (item: ProfileMessageViewModel) => void
  handleFavoriteMessage: (item: ProfileMessageViewModel) => void
  handleReplyMessage: (sender: Profile) => void
  isMessageActionPending: boolean
  canSendMessage: boolean
  canSubmitMessage: boolean
  isSendingMessage: boolean
  hasSendMessageError: boolean
  sendMessageErrorCode: ProfileMessageErrorCode | null
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
  uploadEditorImage: typeof uploadEditorImage
}
