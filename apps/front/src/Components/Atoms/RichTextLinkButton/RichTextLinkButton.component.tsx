import type { RichTextLinkButtonProps } from './RichTextLinkButton.types'
import { useRichTextLinkButton } from './useRichTextLinkButton'

import { ToolbarButton } from '@/DesignSystem'

export function RichTextLinkButton({
  label,
  promptLabel
}: RichTextLinkButtonProps) {
  const { handleMouseDown } = useRichTextLinkButton({ promptLabel })

  return (
    <ToolbarButton
      className="rsw-btn rich-text-editor__toolbar-button"
      label={label}
      onMouseDown={handleMouseDown}
    >
      <span aria-hidden="true">↗</span>
    </ToolbarButton>
  )
}
