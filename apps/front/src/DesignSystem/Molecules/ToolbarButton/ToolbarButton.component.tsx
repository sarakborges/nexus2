import type { ToolbarButtonProps } from './ToolbarButton.types'

import { Button } from '@/DesignSystem/Atoms/Button'

export function ToolbarButton({
  label,
  className,
  onMouseDown,
  disabled,
  isActive,
  children
}: ToolbarButtonProps) {
  return (
    <Button
      variation="transparent"
      className={className}
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      data-active={
        isActive === undefined ? undefined : isActive ? 'true' : 'false'
      }
      aria-pressed={isActive}
      onMouseDown={onMouseDown}
    >
      {children}
    </Button>
  )
}
