import type { OwnedProfileSummary } from '@nexus/common'

export type ProfileListEntryProps = {
  profile: OwnedProfileSummary
  isCurrent?: boolean
  isDeleting?: boolean
  isSettingCurrent?: boolean
  onSetCurrent?: () => void
  onDelete: (profile: OwnedProfileSummary) => void
}
