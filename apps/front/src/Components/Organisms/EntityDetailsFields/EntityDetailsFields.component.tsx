import type {
  EntityDetailsEntity,
  EntityDetailsFieldConfig,
  EntityDetailsFieldsProps
} from './EntityDetailsFields.types'

import { FiHelpCircle } from 'react-icons/fi'

import { AvatarUploadField } from '@/Components/Molecules/AvatarUploadField'
import { RichTextComposerField } from '@/Components/Organisms/RichTextComposerField'
import { FormField, Tooltip } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

const FIELD_CONFIG: Record<EntityDetailsEntity, EntityDetailsFieldConfig> = {
  profile: {
    avatarLabel: 'PROFILE_PICTURE_LABEL',
    avatarPurpose: 'profile-avatar',
    nameLabel: 'PROFILE_NAME_LABEL',
    urlLabel: 'PROFILE_URL_LABEL',
    urlPlaceholder: 'PROFILE_URL_AUTO_PLACEHOLDER',
    urlHelp: 'PROFILE_URL_AUTO_HELP',
    aboutLabel: 'PROFILE_ABOUT_LABEL',
    autoComplete: 'nickname'
  },
  community: {
    avatarLabel: 'COMMUNITY_PICTURE_LABEL',
    avatarPurpose: 'community-avatar',
    nameLabel: 'COMMUNITY_NAME_LABEL',
    urlLabel: 'COMMUNITY_URL_LABEL',
    urlPlaceholder: 'COMMUNITY_URL_AUTO_PLACEHOLDER',
    urlHelp: 'COMMUNITY_URL_AUTO_HELP',
    aboutLabel: 'COMMUNITY_ABOUT_LABEL'
  }
}

export function EntityDetailsFields({
  entity,
  name,
  url,
  picture,
  about,
  onNameChange,
  onUrlChange,
  onPictureChange,
  onAboutChange,
  targetId,
  actorProfileId,
  onUploadImage
}: EntityDetailsFieldsProps) {
  const { t } = useTranslations()
  const config = FIELD_CONFIG[entity]

  return (
    <>
      <div className="entity-form-page__card entity-form-page__card--avatar">
        <AvatarUploadField
          label={t(config.avatarLabel)}
          value={picture}
          fallbackName={name}
          purpose={config.avatarPurpose}
          targetId={targetId}
          actorProfileId={entity === 'community' ? actorProfileId : undefined}
          onChange={onPictureChange}
          selectLabel={t('UPLOAD_SELECT_IMAGE')}
          changeLabel={t('UPLOAD_CHANGE_IMAGE')}
          removeLabel={t('UPLOAD_REMOVE_IMAGE')}
          uploadingLabel={t('UPLOAD_IN_PROGRESS')}
          errorLabel={t('UPLOAD_FAILED')}
          emptyLabel={t('UPLOAD_EMPTY')}
        />
      </div>
      <div className="entity-form-page__card entity-form-page__card--details">
        <FormField
          id={`${entity}-name`}
          label={t(config.nameLabel)}
          type="text"
          autoComplete={config.autoComplete}
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          maxLength={80}
          required
        />
        <FormField
          id={`${entity}-url`}
          label={t(config.urlLabel)}
          labelAccessory={
            entity === 'profile' ? (
              <Tooltip
                label={t('FIELD_HELP_LABEL')}
                content={t(config.urlHelp)}
              >
                <FiHelpCircle aria-hidden="true" />
              </Tooltip>
            ) : undefined
          }
          type="text"
          placeholder={t(config.urlPlaceholder)}
          value={url}
          onChange={(event) => onUrlChange(event.target.value)}
          autoComplete="off"
        />
        <RichTextComposerField
          id={`${entity}-about`}
          label={t(config.aboutLabel)}
          value={about}
          onChange={onAboutChange}
          maxHtmlLength={8000}
          imageButtonLabel={t('RICH_TEXT_INSERT_IMAGE')}
          imageUploadErrorLabel={t('RICH_TEXT_IMAGE_UPLOAD_FAILED')}
          onUploadImage={onUploadImage}
          placeholder={t('RICH_TEXT_PLACEHOLDER')}
        />
      </div>
    </>
  )
}
