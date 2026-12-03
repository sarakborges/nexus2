import type { OwnedProfileSummary } from '@nexus/common'

export type ProfileListEntryProps = {
  profile: OwnedProfileSummary
  isCurrent?: boolean
  isDeleting?: boolean
  onDelete: (profile: OwnedProfileSummary) => void
}
