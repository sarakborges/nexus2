import type { ButtonProps } from './Button.types'

import './Button.style.scss'

export function Button({
  children,
  className,
  disabled = false,
  variation = 'primary',
  size = 'default',
  fullWidth = false,
  mobileFullWidth = false,
  mobileIconOnly = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const classNames = [
    'button',
    `button--${variation}`,
    size === 'compact' ? 'button--compact' : null,
    size === 'dense' ? 'button--dense' : null,
    fullWidth ? 'button--full-width' : null,
    mobileFullWidth ? 'button--mobile-full-width' : null,
    mobileIconOnly ? 'button--mobile-icon-only' : null,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={classNames} type={type} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
