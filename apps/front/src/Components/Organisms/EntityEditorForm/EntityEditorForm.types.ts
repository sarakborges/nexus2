import type { FormEventHandler, ReactNode } from 'react'

import type { EntityDetailsFieldsProps } from '@/Components/Organisms/EntityDetailsFields/EntityDetailsFields.types'

type SharedEntityFields = Omit<
  EntityDetailsFieldsProps,
  'entity' | 'actorProfileId'
>

type EntityEditorFormBaseProps = SharedEntityFields & {
  errorMessage?: string | null
  isSubmitting: boolean
  onSubmit: FormEventHandler<HTMLFormElement>
  onCancel: () => void
  submitLabel: string
  beforeFields?: ReactNode
  children?: ReactNode
}

export type EntityEditorFormProps = EntityEditorFormBaseProps &
  (
    | { entity: 'profile'; actorProfileId?: never }
    | { entity: 'community'; actorProfileId?: string }
  )
