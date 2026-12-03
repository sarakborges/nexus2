import type { RichTextLinkButtonProps } from './RichTextLinkButton.types'

import type { MouseEvent } from 'react'

export type UseRichTextLinkButtonOptions = Pick<
  RichTextLinkButtonProps,
  'promptLabel'
>

export type UseRichTextLinkButtonResult = {
  handleMouseDown: (event: MouseEvent<HTMLButtonElement>) => void
}
