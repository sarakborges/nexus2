import type { UseCommunitiesPageResult } from './useCommunitiesPage.types'
import { useQuery } from '@tanstack/react-query'

import { useEffect } from 'react'
import { useSearchParams } from 'react-router'

import { useAuthSessionState } from '@/Hooks/Auth'
import { useUrlPagination } from '@/Hooks/useUrlPagination'
import { getCommunitiesPage } from '@/Services/Community'
import { queryKeys } from '@/Services/Query/queryKeys'

export function useCommunitiesPage(): UseCommunitiesPageResult {
  const { session, isAuthInitialized } = useAuthSessionState((state) => ({
    session: state.session,
    isAuthInitialized: state.isInitialized
  }))
  const userId = session?.user.id ?? null
  const currentProfileId = session?.user.currentProfile ?? null
  const { page, pageSize, setPage, query, sort, setQuery, setSort } =
    useUrlPagination()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedCommunityTab =
    searchParams.get('tab') === 'managed' ? 'managed' : 'all'

  const communitiesPageQuery = useQuery({
    queryKey: queryKeys.communitiesPage(
      userId ?? '',
      currentProfileId,
      page,
      pageSize,
      query,
      sort,
      requestedCommunityTab
    ),
    queryFn: () =>
      getCommunitiesPage({
        page,
        pageSize,
        query,
        sort,
        communityTab: requestedCommunityTab
      }),
    enabled: Boolean(isAuthInitialized && userId),
    staleTime: 30 * 1000
  })
  const pageData = communitiesPageQuery.data
  const currentProfile = pageData?.currentProfile ?? null
  const communities = pageData?.communities.items ?? []
  const totalItems = pageData?.communities.totalItems ?? 0
  const communityTab = pageData?.communityTab ?? requestedCommunityTab
  const handleCommunityTabChange = (tab: string) => {
    const next = new URLSearchParams(searchParams)
    if (tab === 'managed') next.set('tab', 'managed')
    else next.delete('tab')
    setSearchParams(next)
    if (page !== 1) setPage(1)
  }

  useEffect(() => {
    if (pageData?.communities && pageData.communities.page !== page) {
      setPage(pageData.communities.page)
    }
  }, [pageData?.communities, page, setPage])

  return {
    isAuthInitialized,
    communitiesPageQuery,
    currentProfile,
    page,
    pageSize,
    setPage,
    query,
    sort,
    setQuery,
    setSort,
    communityTab,
    handleCommunityTabChange,
    communities,
    totalItems
  }
}
