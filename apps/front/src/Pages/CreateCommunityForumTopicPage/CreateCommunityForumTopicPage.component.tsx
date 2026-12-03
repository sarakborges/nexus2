import { useCreateCommunityForumTopicPage } from './useCreateCommunityForumTopicPage'

import { useNavigate } from 'react-router'

import { ProfileTypeNotice } from '@/Components/Atoms/ProfileTypeNotice'
import { CommunityForumAccessNotice } from '@/Components/Molecules/CommunityForumAccessNotice'
import { RelationshipActions } from '@/Components/Molecules/RelationshipActions'
import { CommunityForumTopicComposer } from '@/Components/Organisms/CommunityForumTopicComposer'
import { CommunitySidebar } from '@/Components/Organisms/CommunitySidebar'
import { NotFoundState } from '@/Components/Organisms/NotFoundState'
import { AuthenticatedPageState } from '@/Components/Templates/AuthenticatedPageState'
import { SocialPageLayout } from '@/Components/Templates/SocialPageLayout'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

import '../CommunityForumPage/CommunityForumPage.style.scss'

export function CreateCommunityForumTopicPage() {
  const { t } = useTranslations()
  const navigate = useNavigate()
  const {
    normalized,
    session,
    isAuthInitialized,
    composerPageQuery,
    community,
    forumProfile,
    viewerRelationship,
    typeCompatibility,
    canPublish,
    title,
    setTitle,
    content,
    setContent,
    createMutation,
    uploadEditorImage,
    submit,
    canSubmit
  } = useCreateCommunityForumTopicPage()

  if (!normalized) return <NotFoundState />
  if (!isAuthInitialized || composerPageQuery.isLoading) {
    return <AuthenticatedPageState isLoading />
  }
  if (composerPageQuery.isError) {
    return (
      <AuthenticatedPageState
        isError
        onRetry={() => void composerPageQuery.refetch()}
      />
    )
  }
  if (!community) return <NotFoundState />

  return (
    <SocialPageLayout
      sidebar={
        <CommunitySidebar
          community={community}
          active="forum"
          canInteract={typeCompatibility.canInteract}
          relationship={viewerRelationship}
        />
      }
    >
      <section className="community-forum social-page__content-stack">
        <ProfileTypeNotice
          isVisible={
            !typeCompatibility.isChecking && !typeCompatibility.isCompatible
          }
          message={t('PROFILE_TYPE_MISMATCH_NOTICE')}
        />
        <header className="account-card__header">
          <div>
            <h1 className="account-card__title">{t('FORUM_NEW_TOPIC')}</h1>
            <p className="account-card__description">
              {t('FORUM_DESCRIPTION')}
            </p>
          </div>
        </header>
        {canPublish && forumProfile ? (
          <CommunityForumTopicComposer
            title={title}
            onTitleChange={setTitle}
            content={content}
            onContentChange={setContent}
            canSubmit={canSubmit}
            isSubmitting={createMutation.isPending}
            hasError={createMutation.isError}
            onSubmit={submit}
            onCancel={() =>
              navigate(ROUTES.community + '/' + community.url + '/forum')
            }
            onUploadImage={uploadEditorImage}
          />
        ) : (
          <CommunityForumAccessNotice
            message={t('FORUM_MEMBERS_ONLY')}
            action={
              session && typeCompatibility.canInteract ? (
                <RelationshipActions
                  targetId={community.id}
                  targetKind="community"
                  relationship={viewerRelationship}
                />
              ) : undefined
            }
          />
        )}
      </section>
    </SocialPageLayout>
  )
}
