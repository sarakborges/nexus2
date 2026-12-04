import { FieldLayout } from '../FieldLayout'
import type { FormFieldProps } from './FormField.types'

import { Input } from '@/DesignSystem/Atoms/Input'

import './FormField.style.scss'

export function FormField({
  id,
  label,
  labelAccessory,
  description,
  name = id,
  'aria-describedby': ariaDescribedBy,
  ...inputProps
}: FormFieldProps) {
  const descriptionId = description ? `${id}-description` : undefined
  const describedBy =
    [ariaDescribedBy, descriptionId].filter(Boolean).join(' ') || undefined

  return (
    <FieldLayout
      id={id}
      label={label}
      labelAccessory={labelAccessory}
      className="form-field"
      description={description}
      descriptionClassName="form-field__description"
    >
      <Input
        id={id}
        name={name}
        aria-describedby={describedBy}
        {...inputProps}
      />
    </FieldLayout>
  )
}
