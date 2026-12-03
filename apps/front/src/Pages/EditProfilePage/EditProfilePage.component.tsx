import { useEditProfilePage } from './useEditProfilePage'

import { EntityEditorForm } from '@/Components/Organisms/EntityEditorForm'
import { NotFoundState } from '@/Components/Organisms/NotFoundState'
import { EntityEditPageLayout } from '@/Components/Templates/EntityEditPageLayout'
import { useTranslations } from '@/Hooks/Language'

export function EditProfilePage() {
  const { t } = useTranslations()
  const {
    requestedUrl,
    session,
    isAuthInitialized,
    profileEditPageQuery,
    profile,
    typeCompatibility,
    form,
    errorMessage,
    isSubmitting,
    updateForm,
    uploadEditorImage,
    updateProfilePicture,
    cancelEdit,
    handleSubmit
  } = useEditProfilePage()

  return (
    <EntityEditPageLayout
      title={t('PROFILE_EDIT')}
      description={t('PROFILE_EDIT_DESCRIPTION')}
      titleId="edit-profile-title"
      hasValidRequest={Boolean(requestedUrl)}
      isLoading={!isAuthInitialized || profileEditPageQuery.isLoading}
      isError={profileEditPageQuery.isError}
      onRetry={() => void profileEditPageQuery.refetch()}
      isEntityAvailable={Boolean(
        profile && session?.user.profiles.includes(profile.id)
      )}
      isTypeChecking={typeCompatibility.isChecking}
      isTypeCompatible={typeCompatibility.isCompatible}
      isFormReady={Boolean(form)}
      notFound={<NotFoundState />}
    >
      {form && profile && (
        <EntityEditorForm
          entity="profile"
          name={form.name}
          url={form.url}
          picture={profile.picture}
          about={form.about}
          targetId={profile.id}
          onNameChange={(name) => updateForm({ name })}
          onUrlChange={(url) => updateForm({ url })}
          onPictureChange={updateProfilePicture}
          onAboutChange={(about) => updateForm({ about })}
          onUploadImage={uploadEditorImage}
          errorMessage={errorMessage}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onCancel={cancelEdit}
          submitLabel={t('PROFILE_UPDATE_ACTION')}
        />
      )}
    </EntityEditPageLayout>
  )
}
