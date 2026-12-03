export type FloatingNavigationSidebarProps = {
  pathname: string
  hasCurrentProfile: boolean
  profileRoute: string | null
  messagesRoute: string | null
  communitiesRoute: string | null
  isCollapsed: boolean
  onNavigate: () => void
  onClosePanels: () => void
  onCollapse: () => void
  onToggle: () => void
}
