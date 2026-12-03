import type { HomePagePostComposerProps } from './HomePagePostComposer.types'

import { RichTextComposerForm } from '@/Components/Organisms/RichTextComposerForm'
import { useHomePagePostComposer } from '@/Hooks/Home/useHomePagePostComposer.hook'
import { useTranslations } from '@/Hooks/Language'

import './HomePagePostComposer.style.scss'

export function HomePagePostComposer({
  currentProfile
}: HomePagePostComposerProps) {
  const { t } = useTranslations()
  const {
    content,
    setContent,
    canSubmit,
    isSubmitting,
    hasError,
    handleSubmit,
    uploadEditorImage
  } = useHomePagePostComposer({ currentProfile })

  return (
    <RichTextComposerForm
      className="home-page__post-composer"
      id="home-post-content"
      label={t('HOME_POST_COMPOSE_LABEL')}
      value={content}
      onChange={setContent}
      onUploadImage={uploadEditorImage}
      imageButtonLabel={t('RICH_TEXT_INSERT_IMAGE')}
      imageUploadErrorLabel={t('RICH_TEXT_IMAGE_UPLOAD_FAILED')}
      placeholder={t('RICH_TEXT_PLACEHOLDER')}
      error={
        hasError && (
          <p className="home-page__post-error" role="alert">
            {t('HOME_POST_FAILED')}
          </p>
        )
      }
      canSubmit={canSubmit}
      isSubmitting={isSubmitting}
      cancelDisabled={!content || isSubmitting}
      cancelLabel={t('ACTION_CANCEL')}
      submitLabel={t('HOME_POST_PUBLISH')}
      submittingLabel={t('HOME_POST_PUBLISHING')}
      onCancel={() => setContent('')}
      onSubmit={handleSubmit}
    />
  )
}
