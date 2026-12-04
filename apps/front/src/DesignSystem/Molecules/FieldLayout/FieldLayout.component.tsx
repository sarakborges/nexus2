import type { FieldLayoutProps } from './FieldLayout.types'

import { Label } from '@/DesignSystem/Atoms/Label'

import './FieldLayout.style.scss'

export function FieldLayout({
  id,
  label,
  labelAccessory,
  className,
  description,
  descriptionClassName,
  children
}: FieldLayoutProps) {
  const descriptionId = description ? `${id}-description` : undefined

  return (
    <div className={className}>
      <div className="field-layout__label-row">
        <Label htmlFor={id}>{label}</Label>
        {labelAccessory}
      </div>
      {children}
      {description && (
        <p className={descriptionClassName} id={descriptionId}>
          {description}
        </p>
      )}
    </div>
  )
}
