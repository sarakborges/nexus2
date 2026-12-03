import { useEditCommunityPage } from './useEditCommunityPage'

import { CommunityPrivacySelector } from '@/Components/Organisms/CommunityPrivacySelector'
import { EntityEditorForm } from '@/Components/Organisms/EntityEditorForm'
import { NotFoundState } from '@/Components/Organisms/NotFoundState'
import { EntityEditPageLayout } from '@/Components/Templates/EntityEditPageLayout'
import { useTranslations } from '@/Hooks/Language'

export function EditCommunityPage() {
  const { t } = useTranslations()
  const {
    requestedUrl,
    communityEditPageQuery,
    community,
    typeCompatibility,
    ownerProfileId,
    isAuthInitialized,
    form,
    errorMessage,
    isSubmitting,
    updateForm,
    uploadEditorImage,
    updateCommunityPicture,
    cancelEdit,
    handleSubmit
  } = useEditCommunityPage()

  return (
    <EntityEditPageLayout
      title={t('COMMUNITY_EDIT')}
      description={t('COMMUNITY_EDIT_DESCRIPTION')}
      titleId="edit-community-title"
      hasValidRequest={Boolean(requestedUrl)}
      isLoading={!isAuthInitialized || communityEditPageQuery.isLoading}
      isError={communityEditPageQuery.isError}
      onRetry={() => void communityEditPageQuery.refetch()}
      isEntityAvailable={Boolean(community && ownerProfileId)}
      isTypeChecking={typeCompatibility.isChecking}
      isTypeCompatible={typeCompatibility.isCompatible}
      isFormReady={Boolean(form)}
      notFound={<NotFoundState />}
    >
      {form && community && ownerProfileId && (
        <EntityEditorForm
          entity="community"
          name={form.name}
          url={form.url}
          picture={community.picture}
          about={form.about}
          targetId={community.id}
          actorProfileId={ownerProfileId}
          onNameChange={(name) => updateForm({ name })}
          onUrlChange={(url) => updateForm({ url })}
          onPictureChange={updateCommunityPicture}
          onAboutChange={(about) => updateForm({ about })}
          onUploadImage={uploadEditorImage}
          errorMessage={errorMessage}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onCancel={cancelEdit}
          submitLabel={t('COMMUNITY_UPDATE_ACTION')}
        >
          <CommunityPrivacySelector
            value={form.privacy}
            onChange={(privacy) => updateForm({ privacy })}
          />
        </EntityEditorForm>
      )}
    </EntityEditPageLayout>
  )
}
