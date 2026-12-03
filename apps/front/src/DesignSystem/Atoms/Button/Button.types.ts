import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariation =
  | 'primary'
  | 'secondary'
  | 'cancel'
  | 'transparent'
  | 'icon'
  | 'icon-transparent'
  | 'menu'
  | 'menu-danger'
  | 'danger-ghost'
  | 'navigation'
  | 'toolbar'
  | 'backdrop'
  | 'text'

export type ButtonSize = 'default' | 'compact' | 'dense'

export type ButtonProps = {
  variation?: ButtonVariation
  size?: ButtonSize
  fullWidth?: boolean
  mobileFullWidth?: boolean
  mobileIconOnly?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>
