import { useCreateProfilePage } from './useCreateProfilePage'

import { PreferenceOption } from '@/Components/Molecules/PreferenceOption'
import { RequestState } from '@/Components/Molecules/RequestState'
import { EntityEditorForm } from '@/Components/Organisms/EntityEditorForm'
import { PreferenceSelector } from '@/Components/Organisms/PreferenceSelector'
import { EntityFormPageLayout } from '@/Components/Templates/EntityFormPageLayout'
import { useTranslations } from '@/Hooks/Language'

import './CreateProfilePage.style.scss'

export function CreateProfilePage() {
  const { t } = useTranslations()
  const profileTypes = [
    {
      value: 'social',
      label: t('PROFILE_TYPE_SOCIAL'),
      description: t('PROFILE_TYPE_SOCIAL_DESCRIPTION')
    },
    {
      value: 'rp',
      label: t('PROFILE_TYPE_RP'),
      description: t('PROFILE_TYPE_RP_DESCRIPTION')
    },
    {
      value: 'business',
      label: t('PROFILE_TYPE_BUSINESS'),
      description: t('PROFILE_TYPE_BUSINESS_DESCRIPTION')
    }
  ] as const
  const {
    isAuthInitialized,
    name,
    setName,
    url,
    setUrl,
    picture,
    setPicture,
    about,
    setAbout,
    duplicateMediaOmitted,
    type,
    setType,
    errorMessage,
    isSubmitting,
    uploadEditorImage,
    handleSubmit,
    handleCancel
  } = useCreateProfilePage()

  if (!isAuthInitialized) {
    return (
      <EntityFormPageLayout>
        <RequestState isLoading />
      </EntityFormPageLayout>
    )
  }

  return (
    <EntityFormPageLayout
      title={t('CREATE_PROFILE_TITLE')}
      description={t('CREATE_PROFILE_DESCRIPTION')}
      titleId="create-profile-title"
    >
      <EntityEditorForm
        entity="profile"
        name={name}
        url={url}
        picture={picture}
        about={about}
        onNameChange={setName}
        onUrlChange={setUrl}
        onPictureChange={setPicture}
        onAboutChange={setAbout}
        onUploadImage={uploadEditorImage}
        beforeFields={
          duplicateMediaOmitted && (
            <p role="status">{t('PROFILE_DUPLICATE_MEDIA_NOTE')}</p>
          )
        }
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        submitLabel={t('CREATE_PROFILE_ACTION')}
      >
        <PreferenceSelector title={t('PROFILE_TYPE_LABEL')}>
          <main className="create-profile-page__preference-selector-main">
            {profileTypes.map((option) => (
              <PreferenceOption
                key={option.value}
                label={option.label}
                description={option.description}
                isSelected={type === option.value}
                onSelect={() => setType(option.value)}
              />
            ))}
          </main>
        </PreferenceSelector>
      </EntityEditorForm>
    </EntityFormPageLayout>
  )
}
