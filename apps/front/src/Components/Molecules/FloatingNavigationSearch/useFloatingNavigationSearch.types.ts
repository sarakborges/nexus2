import type { SearchScope } from '@nexus/common'

import type { FormEventHandler } from 'react'

export type FloatingNavigationSearchDraft = {
  routeKey: string
  text: string
  scope: SearchScope
}

export type UseFloatingNavigationSearchResult = {
  searchText: string
  searchScope: SearchScope
  setSearchText: (text: string) => void
  setSearchScope: (scope: SearchScope) => void
  handleSearch: FormEventHandler<HTMLFormElement>
}
