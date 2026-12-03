import type { MouseEventHandler, ReactNode } from 'react'

export type ToolbarButtonProps = {
  label: string
  className: string
  onMouseDown: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  isActive?: boolean
  children?: ReactNode
}
