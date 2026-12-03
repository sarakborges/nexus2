import type { CommunityForumReplyComposerProps } from './CommunityForumReplyComposer.types'

import { FormErrorMessage } from '@/Components/Atoms/FormErrorMessage'
import { CommunityForumAccessNotice } from '@/Components/Molecules/CommunityForumAccessNotice'
import { RelationshipActions } from '@/Components/Molecules/RelationshipActions'
import { RequestState } from '@/Components/Molecules/RequestState'
import { RichTextComposerForm } from '@/Components/Organisms/RichTextComposerForm'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

import './CommunityForumReplyComposer.style.scss'

export function CommunityForumReplyComposer({
  isLoading,
  isError,
  onRetry,
  canReply,
  hasSession,
  isMember,
  isTopicLocked,
  communityId,
  value,
  canSubmit,
  isSending,
  hasError,
  onChange,
  onSubmit,
  onCancel,
  onUploadImage
}: CommunityForumReplyComposerProps) {
  const { t } = useTranslations()

  return (
    <section className="account-card community-forum community-forum-reply-composer__card">
      {isLoading || isError ? (
        <RequestState
          isLoading={isLoading}
          isError={isError}
          onRetry={onRetry}
        />
      ) : canReply ? (
        <RichTextComposerForm
          className="community-forum-reply-composer"
          id="forum-reply-content"
          label={t('FORUM_REPLY')}
          value={value}
          onChange={onChange}
          onUploadImage={onUploadImage}
          imageButtonLabel={t('RICH_TEXT_INSERT_IMAGE')}
          imageUploadErrorLabel={t('RICH_TEXT_IMAGE_UPLOAD_FAILED')}
          placeholder={t('RICH_TEXT_PLACEHOLDER')}
          error={
            hasError && (
              <FormErrorMessage>{t('FORUM_TOPIC_ERROR')}</FormErrorMessage>
            )
          }
          canSubmit={canSubmit}
          isSubmitting={isSending}
          cancelDisabled={!value || isSending}
          cancelLabel={t('ACTION_CANCEL')}
          submitLabel={t('FORUM_PUBLISH_REPLY')}
          onCancel={onCancel}
          onSubmit={onSubmit}
        />
      ) : (
        <CommunityForumAccessNotice
          message={isTopicLocked ? t('FORUM_LOCKED') : t('FORUM_MEMBERS_ONLY')}
          signInHref={!hasSession ? ROUTES.signIn : undefined}
          signInLabel={!hasSession ? t('AUTH_SIGN_IN_LINK') : undefined}
          action={
            hasSession && !isMember ? (
              <RelationshipActions
                targetId={communityId}
                targetKind="community"
              />
            ) : undefined
          }
        />
      )}
    </section>
  )
}
