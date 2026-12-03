import type { FloatingNavigationMenuProps } from './FloatingNavigationMenu.types'

import './FloatingNavigationMenu.style.scss'

export function FloatingNavigationMenu({
  variant,
  isOpen,
  trigger,
  children
}: FloatingNavigationMenuProps) {
  return (
    <div
      className={`floating-navigation-menu floating-navigation-menu--${variant}`}
    >
      {trigger}
      {isOpen && children}
    </div>
  )
}
