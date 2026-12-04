import type { UseMyProfilesPageResult } from './useMyProfilesPage.types'
import type { OwnedProfileSummary } from '@nexus/common'
import { useQuery } from '@tanstack/react-query'

import { useState } from 'react'

import {
  useAuthSessionState,
  useSetCurrentProfileMutation
} from '@/Hooks/Auth'
import { useTranslations } from '@/Hooks/Language'
import { useDeleteProfileMutation } from '@/Hooks/Profile'
import { useUrlPagination } from '@/Hooks/useUrlPagination'
import { getOwnedProfiles } from '@/Services/Profile'
import { queryKeys } from '@/Services/Query/queryKeys'
import { useToastStore } from '@/Stores/Toast.store'

export function useMyProfilesPage(): UseMyProfilesPageResult {
  const { t } = useTranslations()
  const showToast = useToastStore((state) => state.showToast)
  const { session, isAuthInitialized } = useAuthSessionState((state) => ({
    session: state.session,
    isAuthInitialized: state.isInitialized
  }))
  const userId = session?.user.id ?? null
  const currentProfileId = session?.user.currentProfile ?? null
  const { page, pageSize, setPage } = useUrlPagination()
  const [profileToDelete, setProfileToDelete] = useState<OwnedProfileSummary | null>(null)

  const profilesQuery = useQuery({
    queryKey: queryKeys.profiles.owned(userId ?? '', page, pageSize),
    queryFn: () => getOwnedProfiles({ page }),
    enabled: Boolean(userId && isAuthInitialized),
    staleTime: 30_000
  })
  const deleteProfileMutation = useDeleteProfileMutation()
  const setCurrentProfileMutation = useSetCurrentProfileMutation()
  const profiles = profilesQuery.data?.items ?? []
  const currentProfile =
    profilesQuery.data?.currentProfile ??
    profiles.find((profile) => profile.id === currentProfileId) ??
    null

  const setCurrentProfile = (profileId: string) => {
    if (setCurrentProfileMutation.isPending || profileId === currentProfileId) {
      return
    }

    setCurrentProfileMutation.mutate(profileId, {
      onSuccess: () => showToast(t('TOAST_PROFILE_SWITCHED')),
      onError: () =>
        showToast(t('NAVIGATION_PROFILE_UPDATE_ERROR'), 'error')
    })
  }

  const requestDeleteProfile = (profile: OwnedProfileSummary) => {
    if (!deleteProfileMutation.isPending) setProfileToDelete(profile)
  }

  const cancelDeleteProfile = () => {
    if (!deleteProfileMutation.isPending) setProfileToDelete(null)
  }

  const confirmDeleteProfile = () => {
    if (!profileToDelete || deleteProfileMutation.isPending) return
    deleteProfileMutation.mutate(profileToDelete.id, {
      onSuccess: () => {
        setProfileToDelete(null)
        showToast(t('PROFILE_DELETE_SUCCESS'))
        if (profiles.filter((profile) => profile.id !== profileToDelete.id).length === 0 && page > 1) {
          setPage(page - 1)
        }
      },
      onError: () => showToast(t('PROFILE_DELETE_ERROR'), 'error')
    })
  }

  return {
    isAuthInitialized,
    currentProfileId,
    currentProfile,
    profilesQuery,
    profiles,
    page,
    pageSize,
    setPage,
    isDeletingProfile: deleteProfileMutation.isPending,
    profileToDelete,
    requestDeleteProfile,
    cancelDeleteProfile,
    confirmDeleteProfile,
    setCurrentProfile,
    isSettingCurrentProfile: setCurrentProfileMutation.isPending
  }
}
