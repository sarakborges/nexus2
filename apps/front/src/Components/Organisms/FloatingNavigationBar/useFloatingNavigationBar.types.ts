import type { FloatingNavigationBarProps } from './FloatingNavigationBar.types'
import type { Profile } from '@nexus/common'

import type { RefObject } from 'react'

export type UseFloatingNavigationBarOptions = Pick<
  FloatingNavigationBarProps,
  'onOpenSettings'
>

export type NavigationPanel = 'account' | 'notifications'

export type OpenPanel = {
  panel: NavigationPanel
  pathname: string
} | null

export type UseFloatingNavigationBarResult = {
  isAuthenticated: boolean
  navigationRef: RefObject<HTMLDivElement | null>
  activePanel: NavigationPanel | null
  pathname: string
  currentProfile: Profile | undefined
  profileRoute: string | null
  messagesRoute: string | null
  communitiesRoute: string | null
  editProfileRoute: string | null
  isSidebarCollapsed: boolean
  closePanels: () => void
  closeNavigationAfterNavigate: () => void
  collapseSidebar: () => void
  toggleSidebar: () => void
  togglePanel: (panel: NavigationPanel) => void
  hasProfiles: boolean
  isSigningOut: boolean
  isDeletingAccount: boolean
  isDeleteAccountConfirmationOpen: boolean
  handleOpenSettings: () => void
  handleSignOut: () => void
  requestDeleteAccount: () => void
  cancelDeleteAccount: () => void
  confirmDeleteAccount: () => void
}
