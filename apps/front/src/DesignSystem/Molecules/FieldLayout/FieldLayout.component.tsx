import type { FieldLayoutProps } from './FieldLayout.types'

import { Label } from '@/DesignSystem/Atoms/Label'

export function FieldLayout({
  id,
  label,
  className,
  description,
  descriptionClassName,
  children
}: FieldLayoutProps) {
  const descriptionId = description ? `${id}-description` : undefined

  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {description && (
        <p className={descriptionClassName} id={descriptionId}>
          {description}
        </p>
      )}
    </div>
  )
}
