import type { UseProfilePageResult } from './useProfilePage.types'
import { useQuery } from '@tanstack/react-query'

import { useNavigate, useParams } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { useAuthSessionState } from '@/Hooks/Auth'
import { getProfilePage } from '@/Services/Profile'
import { queryKeys } from '@/Services/Query/queryKeys'
import { normalizeEntityUrl } from '@/Utils/entityUrl.utils'

export function useProfilePage(): UseProfilePageResult {
  const { url } = useParams<{ url: string }>()
  const navigate = useNavigate()
  const { session, isAuthInitialized } = useAuthSessionState((state) => ({
    session: state.session,
    isAuthInitialized: state.isInitialized
  }))
  const viewerUserId = session?.user.id ?? null
  const currentProfileId = session?.user.currentProfile ?? null
  const requestedUrl = normalizeEntityUrl(url)

  const profilePageQuery = useQuery({
    queryKey: queryKeys.profilePage(
      requestedUrl,
      viewerUserId,
      currentProfileId
    ),
    queryFn: () => getProfilePage(requestedUrl),
    enabled: Boolean(requestedUrl && isAuthInitialized),
    staleTime: 30 * 1000
  })
  const profile = profilePageQuery.data?.profile
  const currentProfileType = profilePageQuery.data?.currentProfileType ?? null
  const isChecking = Boolean(currentProfileId && profilePageQuery.isLoading)
  const isCompatible =
    !currentProfileId ||
    (profilePageQuery.isSuccess &&
      currentProfileType === (profile?.type ?? 'social'))
  const typeCompatibility = {
    isChecking,
    isCompatible,
    canInteract: !session || (isCompatible && !isChecking)
  }
  const viewerRelationship = profilePageQuery.data?.viewerRelationship ?? null
  const friends = profilePageQuery.data?.friends.items ?? []
  const communities = profilePageQuery.data?.communities.items ?? []

  const isOwner = Boolean(profile && currentProfileId === profile.id)

  const openEditProfile = () => {
    if (profile) navigate(ROUTES.profile + '/' + profile.url + '/edit')
  }

  return {
    requestedUrl,
    isAuthInitialized,
    profilePageQuery,
    profile,
    viewerRelationship,
    typeCompatibility,
    canInteract: typeCompatibility.canInteract,
    friends,
    communities,
    isOwner,
    openEditProfile
  }
}
