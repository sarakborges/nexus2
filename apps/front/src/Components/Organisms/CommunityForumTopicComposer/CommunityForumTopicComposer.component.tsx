import type { CommunityForumTopicComposerProps } from './CommunityForumTopicComposer.types'

import { FormErrorMessage } from '@/Components/Atoms/FormErrorMessage'
import { RichTextComposerForm } from '@/Components/Organisms/RichTextComposerForm'
import { FormField } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './CommunityForumTopicComposer.style.scss'

export function CommunityForumTopicComposer({
  title,
  onTitleChange,
  content,
  onContentChange,
  canSubmit,
  isSubmitting,
  hasError,
  onSubmit,
  onCancel,
  onUploadImage
}: CommunityForumTopicComposerProps) {
  const { t } = useTranslations()

  return (
    <RichTextComposerForm
      className="community-forum-topic-composer"
      id="forum-topic-content"
      label={t('FORUM_TOPIC_CONTENT')}
      value={content}
      onChange={onContentChange}
      onUploadImage={onUploadImage}
      imageButtonLabel={t('RICH_TEXT_INSERT_IMAGE')}
      imageUploadErrorLabel={t('RICH_TEXT_IMAGE_UPLOAD_FAILED')}
      placeholder={t('RICH_TEXT_PLACEHOLDER')}
      leadingContent={
        <FormField
          id="forum-topic-title"
          label={t('FORUM_TOPIC_TITLE')}
          type="text"
          value={title}
          maxLength={140}
          onChange={(event) => onTitleChange(event.target.value)}
          required
        />
      }
      error={
        hasError && (
          <FormErrorMessage>{t('FORUM_TOPIC_ERROR')}</FormErrorMessage>
        )
      }
      canSubmit={canSubmit}
      isSubmitting={isSubmitting}
      cancelDisabled={isSubmitting || (!title && !content)}
      cancelLabel={t('ACTION_CANCEL')}
      submitLabel={t('FORUM_PUBLISH_TOPIC')}
      onCancel={onCancel}
      onSubmit={onSubmit}
    />
  )
}
