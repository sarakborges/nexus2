import type {
  FloatingNavigationSearchDraft,
  UseFloatingNavigationSearchResult
} from './useFloatingNavigationSearch.types'
import type { SearchScope } from '@nexus/common'

import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

import { ROUTES } from '@/Constants/routes'

const SEARCH_SCOPES: SearchScope[] = ['all', 'profiles', 'communities']

export function useFloatingNavigationSearch(): UseFloatingNavigationSearchResult {
  const navigate = useNavigate()
  const location = useLocation()
  const routeKey = location.pathname + location.search
  const isSearchRoute =
    location.pathname === ROUTES.search ||
    location.pathname.startsWith(ROUTES.search + '/')
  const routeSegments = isSearchRoute
    ? location.pathname.slice(ROUTES.search.length).split('/').filter(Boolean)
    : []
  const routeParams = new URLSearchParams(location.search)
  const routeQuery = isSearchRoute ? (routeParams.get('query') ?? '') : ''
  const requestedScope = routeSegments[0] ?? routeParams.get('scope')
  const routeScope: SearchScope = SEARCH_SCOPES.includes(
    requestedScope as SearchScope
  )
    ? (requestedScope as SearchScope)
    : 'all'
  const [draft, setDraft] = useState<FloatingNavigationSearchDraft | null>(null)
  const searchText = draft?.routeKey === routeKey ? draft.text : routeQuery
  const searchScope = draft?.routeKey === routeKey ? draft.scope : routeScope

  return {
    searchText,
    searchScope,
    setSearchText: (text) => setDraft({ routeKey, text, scope: searchScope }),
    setSearchScope: (scope) => setDraft({ routeKey, text: searchText, scope }),
    handleSearch: (event) => {
      event.preventDefault()
      const params = new URLSearchParams(location.search)
      const query = searchText.trim()
      if (query) params.set('query', query)
      else params.delete('query')
      params.delete('scope')
      params.delete('page')
      params.delete('pageSize')

      const search = params.toString()
      navigate(
        `${ROUTES.search}/${searchScope}/1${search ? `?${search}` : ''}`
      )
    }
  }
}
