import type { FormEventHandler, ReactNode } from 'react'
import type {
  EntityDetailsEntity,
  EntityDetailsFieldsProps
} from '@/Components/Organisms/EntityDetailsFields/EntityDetailsFields.types'

import { FormErrorMessage } from '@/Components/Atoms/FormErrorMessage'
import { EntityDetailsFields } from '@/Components/Organisms/EntityDetailsFields'
import { Button } from '@/DesignSystem/Atoms/Button'
import { useTranslations } from '@/Hooks/Language'

type SharedEntityFields = Omit<EntityDetailsFieldsProps, 'entity' | 'actorProfileId'>

type EntityEditorFormBaseProps = SharedEntityFields & {
  errorMessage?: string | null
  isSubmitting: boolean
  onSubmit: FormEventHandler<HTMLFormElement>
  onCancel: () => void
  submitLabel: string
  beforeFields?: ReactNode
  children?: ReactNode
}

export type EntityEditorFormProps = EntityEditorFormBaseProps & (
  | { entity: 'profile'; actorProfileId?: never }
  | { entity: 'community'; actorProfileId?: string }
)

export function EntityEditorForm(props: EntityEditorFormProps) {
  const { t } = useTranslations()
  const sharedFields: SharedEntityFields = {
    name: props.name,
    url: props.url,
    picture: props.picture,
    about: props.about,
    onNameChange: props.onNameChange,
    onUrlChange: props.onUrlChange,
    onPictureChange: props.onPictureChange,
    onAboutChange: props.onAboutChange,
    targetId: props.targetId,
    onUploadImage: props.onUploadImage
  }

  const detailsFields = props.entity === 'community'
    ? (
        <EntityDetailsFields
          {...sharedFields}
          entity="community"
          actorProfileId={props.actorProfileId}
        />
      )
    : <EntityDetailsFields {...sharedFields} entity="profile" />

  return (
    <form className="entity-form-page__form" onSubmit={props.onSubmit}>
      {props.beforeFields}
      {detailsFields}
      {props.errorMessage && (
        <FormErrorMessage>{props.errorMessage}</FormErrorMessage>
      )}
      {props.children}
      <div className="entity-form-page__actions">
        <Button
          type="button"
          variation="secondary"
          onClick={props.onCancel}
        >
          {t('ACTION_CANCEL')}
        </Button>
        <Button
          type="submit"
          disabled={props.isSubmitting || props.about.length > 8000}
        >
          {props.isSubmitting ? t('AUTH_SUBMITTING') : props.submitLabel}
        </Button>
      </div>
    </form>
  )
}
