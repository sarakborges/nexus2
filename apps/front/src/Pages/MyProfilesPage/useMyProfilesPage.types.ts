import type { OwnedProfileSummary, OwnedProfilesPage } from '@nexus/common'
import type { UseQueryResult } from '@tanstack/react-query'

export type UseMyProfilesPageResult = {
  isAuthInitialized: boolean
  currentProfileId: string | null
  currentProfile: OwnedProfileSummary | null
  profilesQuery: UseQueryResult<OwnedProfilesPage, Error>
  profiles: OwnedProfileSummary[]
  page: number
  pageSize: number
  setPage: (page: number) => void
  isDeletingProfile: boolean
  profileToDelete: OwnedProfileSummary | null
  requestDeleteProfile: (profile: OwnedProfileSummary) => void
  cancelDeleteProfile: () => void
  confirmDeleteProfile: () => void
  setCurrentProfile: (profileId: string) => void
  isSettingCurrentProfile: boolean
}
