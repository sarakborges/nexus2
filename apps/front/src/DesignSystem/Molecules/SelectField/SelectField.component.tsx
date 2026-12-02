import { Select } from '@/DesignSystem/Atoms/Select'
import { FieldLayout } from '../FieldLayout'

import type { SelectFieldProps } from './SelectField.types'

import './SelectField.style.scss'

export function SelectField({
  id,
  label,
  containerClassName,
  ...selectProps
}: SelectFieldProps) {
  const classNames = ['select-field', containerClassName]
    .filter(Boolean)
    .join(' ')

  return (
    <FieldLayout id={id} label={label} className={classNames}>
      <Select id={id} {...selectProps} />
    </FieldLayout>
  )
}
