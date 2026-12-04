import type { ReactNode } from 'react'

export type FloatingNavigationMenuProps = {
  variant: 'account' | 'notifications'
  isOpen: boolean
  trigger: ReactNode
  children: ReactNode
}
