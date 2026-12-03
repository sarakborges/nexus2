import { useCreateCommunityPage } from './useCreateCommunityPage'

import { CommunityPrivacySelector } from '@/Components/Organisms/CommunityPrivacySelector'
import { EntityEditorForm } from '@/Components/Organisms/EntityEditorForm'
import { EntityFormPageLayout } from '@/Components/Templates/EntityFormPageLayout'
import { useTranslations } from '@/Hooks/Language'

export function CreateCommunityPage() {
  const { t } = useTranslations()
  const {
    name,
    setName,
    url,
    setUrl,
    picture,
    setPicture,
    about,
    setAbout,
    privacy,
    setPrivacy,
    errorMessage,
    isSubmitting,
    uploadEditorImage,
    handleSubmit,
    handleCancel
  } = useCreateCommunityPage()

  return (
    <EntityFormPageLayout
      title={t('COMMUNITY_CREATE_TITLE')}
      description={t('COMMUNITY_CREATE_DESCRIPTION')}
      titleId="create-community-title"
    >
      <EntityEditorForm
        entity="community"
        name={name}
        url={url}
        picture={picture}
        about={about}
        onNameChange={setName}
        onUrlChange={setUrl}
        onPictureChange={setPicture}
        onAboutChange={setAbout}
        onUploadImage={uploadEditorImage}
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        submitLabel={t('COMMUNITY_CREATE_ACTION')}
      >
        <CommunityPrivacySelector value={privacy} onChange={setPrivacy} />
      </EntityEditorForm>
    </EntityFormPageLayout>
  )
}
