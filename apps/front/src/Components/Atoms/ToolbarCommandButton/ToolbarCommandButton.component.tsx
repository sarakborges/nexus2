import type { ToolbarCommandButtonProps } from './ToolbarCommandButton.types'
import { useToolbarCommandButton } from './useToolbarCommandButton'

import { ToolbarButton } from '@/DesignSystem'

export function ToolbarCommandButton({
  title,
  command,
  children
}: ToolbarCommandButtonProps) {
  const { handleMouseDown, isActive } = useToolbarCommandButton({ command })

  return (
    <ToolbarButton
      className="rsw-btn rich-text-editor__toolbar-button"
      label={title}
      isActive={isActive}
      onMouseDown={handleMouseDown}
    >
      {children}
    </ToolbarButton>
  )
}
