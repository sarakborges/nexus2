import type { UseProfileMessagesPageResult } from './useProfileMessagesPage.types'
import type { Profile } from '@nexus/common'
import { useQuery } from '@tanstack/react-query'

import { type FormEvent, useMemo, useState } from 'react'
import { useParams } from 'react-router'

import type { ProfileMessageViewModel } from '@/Components/Organisms/ProfileMessageList/ProfileMessageList.types'
import { hasRichTextContent } from '@/Components/Organisms/RichTextEditor/richText.utils'
import { useAuthSessionState } from '@/Hooks/Auth'
import { useTranslations } from '@/Hooks/Language'
import {
  useCreateProfileMessageMutation,
  useDeleteProfileMessageMutation,
  useSetProfileMessageFavoriteMutation
} from '@/Hooks/ProfileMessage'
import { useUrlPagination } from '@/Hooks/useUrlPagination'
import {
  ProfileMessageError,
  getProfileMessagesPage
} from '@/Services/ProfileMessage'
import { queryKeys } from '@/Services/Query/queryKeys'
import { uploadEditorImage } from '@/Services/Uploads'
import { useToastStore } from '@/Stores/Toast.store'
import { normalizeEntityUrl } from '@/Utils/entityUrl.utils'

export function useProfileMessagesPage(): UseProfileMessagesPageResult {
  const { t } = useTranslations()
  const { url } = useParams<{ url: string }>()
  const requestedUrl = normalizeEntityUrl(url)
  const { session, isAuthInitialized } = useAuthSessionState((state) => ({
    session: state.session,
    isAuthInitialized: state.isInitialized
  }))
  const currentProfileId = session?.user.currentProfile ?? null
  const showToast = useToastStore((state) => state.showToast)
  const { page, pageSize, setPage, query, sort, setQuery, setSort } =
    useUrlPagination()
  const [content, setContent] = useState('')
  const [requestedMessageTab, setRequestedMessageTab] = useState<
    'all' | 'favorites'
  >('all')
  const [replyTo, setReplyTo] = useState<Profile | null>(null)

  const profileMessagesPageQuery = useQuery({
    queryKey: queryKeys.profileMessagesPage(
      requestedUrl,
      page,
      pageSize,
      session?.user.id ?? null,
      currentProfileId,
      query,
      sort,
      requestedMessageTab
    ),
    queryFn: () =>
      getProfileMessagesPage(requestedUrl, {
        page,
        pageSize,
        query,
        sort,
        messageTab: requestedMessageTab
      }),
    enabled: Boolean(requestedUrl && isAuthInitialized),
    staleTime: 30 * 1000
  })
  const pageData = profileMessagesPageQuery.data
  const profile = pageData?.profile
  const isProfileOwner = pageData?.isProfileOwner ?? false
  const viewerRelationship = pageData?.viewerRelationship ?? null
  const currentProfileType = pageData?.currentProfileType ?? null

  // A profile owner can always view and manage their own message inbox.
  // Cross-type restrictions apply only when the active profile is acting on
  // another profile, not when the user is reading their own profile.
  const isChecking = Boolean(
    !isProfileOwner && currentProfileId && profileMessagesPageQuery.isLoading
  )
  const isCompatible =
    isProfileOwner ||
    !currentProfileId ||
    (profileMessagesPageQuery.isSuccess &&
      currentProfileType === (profile?.type ?? 'social'))
  const typeCompatibility = {
    isChecking,
    isCompatible,
    canInteract: isProfileOwner || !session || (isCompatible && !isChecking)
  }
  const canInteract = typeCompatibility.canInteract
  const totalItems = pageData?.messages.totalItems ?? 0
  const sendersById = useMemo(
    () =>
      new Map(
        (pageData?.senders ?? []).map((sender) => [sender.id, sender] as const)
      ),
    [pageData?.senders]
  )
  const messageItems = useMemo<ProfileMessageViewModel[]>(
    () =>
      (pageData?.messages.items ?? []).map((message) => {
        const permissions = pageData?.messagePermissions[message.id]
        return {
          message,
          sender: sendersById.get(message.fromProfileId),
          canDelete: permissions?.canDelete ?? false,
          canFavorite: permissions?.canFavorite ?? false,
          canReply: permissions?.canReply ?? false
        }
      }),
    [pageData?.messages.items, sendersById, pageData?.messagePermissions]
  )
  const messageSenderProfileId = replyTo
    ? currentProfileId
    : (currentProfileId ?? (isProfileOwner ? (profile?.id ?? null) : null))
  const messageTargetProfileId = replyTo?.id ?? profile?.id ?? null
  const canSendMessage = Boolean(
    profile &&
    session &&
    messageSenderProfileId &&
    messageTargetProfileId &&
    canInteract
  )
  const sendMessageMutation = useCreateProfileMessageMutation()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (
      !hasRichTextContent(content) ||
      content.length > 8000 ||
      !canSendMessage ||
      !profile ||
      !messageSenderProfileId
    )
      return

    await sendMessageMutation.mutateAsync(
      {
        fromProfileId: messageSenderProfileId,
        toProfileId: messageTargetProfileId!,
        content
      },
      {
        onSuccess: () => {
          setContent('')
          setReplyTo(null)
          if (page !== 1) setPage(1)
          showToast(t('TOAST_MESSAGE_SENT'))
        },
        onError: () => showToast(t('TOAST_ACTION_FAILED'), 'error')
      }
    )
  }

  const deleteMessageMutation = useDeleteProfileMessageMutation({
    profileUrl: requestedUrl
  })
  const favoriteMessageMutation = useSetProfileMessageFavoriteMutation({
    profileUrl: requestedUrl
  })
  const handleDeleteMessage = (item: ProfileMessageViewModel) => {
    if (!profile || !item.canDelete) return
    const actorProfileId = isProfileOwner
      ? profile.id
      : item.message.fromProfileId
    deleteMessageMutation.mutate(
      {
        recipientProfileId: profile.id,
        messageId: item.message.id,
        actorProfileId
      },
      {
        onSuccess: () => showToast(t('PROFILE_MESSAGE_DELETED')),
        onError: () => showToast(t('TOAST_ACTION_FAILED'), 'error')
      }
    )
  }
  const handleFavoriteMessage = (item: ProfileMessageViewModel) => {
    if (!profile || !item.canFavorite) return
    favoriteMessageMutation.mutate(
      {
        recipientProfileId: profile.id,
        messageId: item.message.id,
        actorProfileId: profile.id,
        isFavorite: !item.message.isFavorite
      },
      {
        onSuccess: () => showToast(t('PROFILE_MESSAGE_FAVORITE_UPDATED')),
        onError: () => showToast(t('TOAST_ACTION_FAILED'), 'error')
      }
    )
  }
  const handleReplyMessage = (sender: Profile) => {
    setContent('')
    setReplyTo(sender)
  }
  const handleCancelReply = () => setReplyTo(null)
  const handleMessageTabChange = (tab: string) => {
    setRequestedMessageTab(tab === 'favorites' ? 'favorites' : 'all')
    if (page !== 1) setPage(1)
  }

  return {
    requestedUrl,
    session,
    isAuthInitialized,
    page,
    pageSize,
    setPage,
    query,
    sort,
    setQuery,
    setSort,
    content,
    setContent,
    replyTo,
    handleCancelReply,
    messageTab: pageData?.messageTab ?? requestedMessageTab,
    handleMessageTabChange,
    profileMessagesPageQuery,
    profile,
    viewerRelationship,
    typeCompatibility,
    isProfileOwner,
    totalItems,
    messageItems,
    handleDeleteMessage,
    handleFavoriteMessage,
    handleReplyMessage,
    isMessageActionPending:
      deleteMessageMutation.isPending || favoriteMessageMutation.isPending,
    canSendMessage,
    canSubmitMessage: hasRichTextContent(content) && content.length <= 8000,
    isSendingMessage: sendMessageMutation.isPending,
    hasSendMessageError: sendMessageMutation.isError,
    sendMessageErrorCode:
      sendMessageMutation.error instanceof ProfileMessageError
        ? sendMessageMutation.error.code
        : null,
    handleSubmit,
    uploadEditorImage
  }
}
