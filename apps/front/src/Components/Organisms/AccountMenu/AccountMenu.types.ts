import type { Profile } from '@nexus/common'

export type AccountMenuProps = {
  isOpen: boolean
  onToggle: () => void
  currentProfile: Profile | null
  isSigningOut: boolean
  isDeletingAccount: boolean
  onRequestDeleteAccount: () => void
  onOpenSettings: () => void
  onOpenProfileSettings: () => void
  onSignOut: () => void
  onClose: () => void
}
