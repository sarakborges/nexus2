import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'

export type SocialSidebarNavigationItem = {
  href: string
  label: string
  isActive: boolean
  Icon: IconType
}

export type SocialSidebarProps = {
  href: string
  imageLabel: string
  name: string
  picture: string
  pictureVariant: 'profile' | 'community'
  metadata?: string
  relationshipActions?: ReactNode
  navigationLabel: string
  navigationItems: SocialSidebarNavigationItem[]
}
