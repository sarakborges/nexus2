import type { UseSearchPageResult } from './useSearchPage.types'
import type { ListSort, SearchScope } from '@nexus/common'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '@nexus/common'
import { useQuery } from '@tanstack/react-query'

import { useCallback, useEffect } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { queryKeys } from '@/Services/Query/queryKeys'
import { searchEntities } from '@/Services/Search/search.service'

const SEARCH_SCOPES: SearchScope[] = ['all', 'profiles', 'communities']
const SORT_OPTIONS: ListSort[] = [
  'activity-desc',
  'activity-asc',
  'name-asc',
  'name-desc'
]

function positivePage(value: string | undefined, fallback = DEFAULT_PAGE) {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback
}

function buildSearchPath(
  scope: SearchScope,
  page: number,
  params: URLSearchParams
) {
  const query = new URLSearchParams(params)
  query.delete('scope')
  query.delete('page')
  query.delete('pageSize')
  const search = query.toString()

  return `${ROUTES.search}/${scope}/${page}${search ? `?${search}` : ''}`
}

export function useSearchPage(): UseSearchPageResult {
  const navigate = useNavigate()
  const location = useLocation()
  const routeParams = useParams()
  const [searchParams] = useSearchParams()
  const searchParamsString = searchParams.toString()
  const legacyScope = searchParams.get('scope') ?? undefined
  const requestedScope = routeParams.scope ?? legacyScope
  const scope: SearchScope = SEARCH_SCOPES.includes(requestedScope as SearchScope)
    ? (requestedScope as SearchScope)
    : 'all'
  const page = positivePage(routeParams.page ?? searchParams.get('page') ?? undefined)
  const query = (searchParams.get('query') ?? '').trim()
  const requestedSort = searchParams.get('sort')
  const sort: ListSort = SORT_OPTIONS.includes(requestedSort as ListSort)
    ? (requestedSort as ListSort)
    : 'activity-desc'
  const canonicalPath = buildSearchPath(scope, page, searchParams)
  const currentLocation = location.pathname + location.search

  useEffect(() => {
    if (currentLocation !== canonicalPath) {
      navigate(canonicalPath, { replace: true })
    }
  }, [canonicalPath, currentLocation, navigate])

  const setPage = useCallback(
    (nextPage: number) => {
      navigate(
        buildSearchPath(
          scope,
          Math.max(1, Math.floor(nextPage)),
          new URLSearchParams(searchParamsString)
        )
      )
    },
    [navigate, scope, searchParamsString]
  )

  const setSort = useCallback(
    (nextSort: ListSort) => {
      const next = new URLSearchParams(searchParamsString)
      if (nextSort === 'activity-desc') next.delete('sort')
      else next.set('sort', nextSort)
      navigate(buildSearchPath(scope, 1, next))
    },
    [navigate, scope, searchParamsString]
  )

  const searchQuery = useQuery({
    queryKey: queryKeys.search(query, scope, sort, page, DEFAULT_PAGE_SIZE),
    queryFn: () =>
      searchEntities({
        query,
        scope,
        page,
        pageSize: DEFAULT_PAGE_SIZE,
        sort
      }),
    enabled: true
  })

  return {
    query,
    searchQuery,
    results: searchQuery.data?.items ?? [],
    totalItems: searchQuery.data?.totalItems ?? 0,
    page: searchQuery.data?.page ?? page,
    pageSize: searchQuery.data?.pageSize ?? DEFAULT_PAGE_SIZE,
    sort,
    setPage,
    setSort
  }
}
