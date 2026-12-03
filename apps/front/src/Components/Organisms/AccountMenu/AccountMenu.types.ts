import type { Profile } from '@nexus/common'

export type AccountMenuProps = {
  isOpen: boolean
  onToggle: () => void
  profiles: Profile[]
  hasProfiles: boolean
  currentProfileId: string | null
  currentProfile: Profile | null
  editProfileRoute: string | null
  profilesLoading: boolean
  profilesError: boolean
  profilesSuccess: boolean
  isProfileSwitcherOpen: boolean
  isSelectionPending: boolean
  isSelectionError: boolean
  isSigningOut: boolean
  isDeletingAccount: boolean
  onRequestDeleteAccount: () => void
  onToggleProfileSwitcher: () => void
  onRetryProfiles: () => void
  onSelectProfile: (profileId: string) => void
  onOpenSettings: () => void
  onOpenProfileSettings: () => void
  onSignOut: () => void
  onClose: () => void
}
