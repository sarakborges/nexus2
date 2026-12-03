import type { ToolbarCommandButtonProps } from './ToolbarCommandButton.types'

import type { MouseEvent } from 'react'

export type UseToolbarCommandButtonOptions = Pick<
  ToolbarCommandButtonProps,
  'command'
>

export type UseToolbarCommandButtonResult = {
  handleMouseDown: (event: MouseEvent<HTMLButtonElement>) => void
  isActive: boolean
}
