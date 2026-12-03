import type { MemberTab } from './CommunityMembersPage.types'
import type { UseCommunityMembersPageResult } from './useCommunityMembersPage.types'
import { useQuery } from '@tanstack/react-query'

import { useEffect, useState } from 'react'
import { useParams } from 'react-router'

import { useAuthSessionState } from '@/Hooks/Auth'
import { useUrlPagination } from '@/Hooks/useUrlPagination'
import { getCommunityMembersPage } from '@/Services/CommunityRelationship'
import { queryKeys } from '@/Services/Query/queryKeys'
import { normalizeEntityUrl } from '@/Utils/entityUrl.utils'

export function useCommunityMembersPage(): UseCommunityMembersPageResult {
  const { url } = useParams<{ url: string }>()
  const normalized = normalizeEntityUrl(url)
  const { session, isAuthInitialized } = useAuthSessionState((state) => ({
    session: state.session,
    isAuthInitialized: state.isInitialized
  }))
  const viewerUserId = session?.user.id ?? null
  const profileIds = session?.user.profiles ?? []
  const currentProfileId = session?.user.currentProfile ?? null
  const [activeTab, setActiveTab] = useState<MemberTab>('all')
  const { page, pageSize, setPage, query, sort, setQuery, setSort } =
    useUrlPagination('page')
  const {
    page: pendingPage,
    pageSize: pendingPageSize,
    setPage: setPendingPage
  } = useUrlPagination('pendingPage')

  const communityMembersPageQuery = useQuery({
    queryKey: queryKeys.communityMembersPage(
      normalized,
      activeTab,
      page,
      pendingPage,
      viewerUserId,
      profileIds,
      currentProfileId,
      query,
      sort
    ),
    queryFn: () =>
      getCommunityMembersPage(normalized, {
        tab: activeTab,
        page,
        pendingPage,
        query,
        sort
      }),
    enabled: Boolean(normalized && isAuthInitialized),
    staleTime: 30 * 1000
  })
  const pageData = communityMembersPageQuery.data
  const community = pageData?.community
  const currentProfileType = pageData?.currentProfileType ?? null
  const isChecking = Boolean(
    currentProfileId && communityMembersPageQuery.isLoading
  )
  const isCompatible =
    !currentProfileId ||
    (communityMembersPageQuery.isSuccess &&
      currentProfileType === (community?.type ?? 'social'))
  const typeCompatibility = {
    isChecking,
    isCompatible,
    canInteract: !session || (isCompatible && !isChecking)
  }
  const visibleTab = pageData?.visibleTab ?? 'all'
  const isStaff = pageData?.isStaff ?? false
  const relationships = pageData?.relationships ?? []
  const viewerRelationship = pageData?.viewerRelationship ?? null
  const actorProfileId = pageData?.actorProfileId ?? null
  const currentRole = pageData?.actorRole ?? null
  const members = pageData?.members.items ?? []
  const totalMembers = pageData?.members.totalItems ?? 0
  const pending = pageData?.pending.items ?? []
  const totalPending = pageData?.pending.totalItems ?? 0

  useEffect(() => {
    if (pageData?.members && pageData.members.page !== page) {
      setPage(pageData.members.page)
    }
  }, [pageData?.members, page, setPage])
  useEffect(() => {
    if (pageData?.pending && pageData.pending.page !== pendingPage) {
      setPendingPage(pageData.pending.page)
    }
  }, [pageData?.pending, pendingPage, setPendingPage])

  return {
    normalized,
    isAuthInitialized,
    activeTab,
    setActiveTab,
    page,
    pageSize,
    setPage,
    query,
    sort,
    setQuery,
    setSort,
    pendingPage,
    pendingPageSize,
    setPendingPage,
    communityMembersPageQuery,
    community,
    typeCompatibility,
    relationships,
    viewerRelationship,
    actorProfileId,
    currentRole,
    isStaff,
    visibleTab,
    members,
    totalMembers,
    pending,
    totalPending
  }
}
