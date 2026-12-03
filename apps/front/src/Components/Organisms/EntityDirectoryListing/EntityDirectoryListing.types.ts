import type { ListSort } from '@nexus/common'

import type { ReactNode } from 'react'

import type { EntityDirectoryGridEntry } from '@/Components/Organisms/EntityDirectoryGrid/EntityDirectoryGrid.types'

export type EntityDirectoryListingProps = {
  header?: ReactNode
  toolbar?: ReactNode
  notice?: ReactNode
  query: string
  sort: ListSort
  onQueryChange: (query: string) => void
  onSortChange: (sort: ListSort) => void
  totalItems: number
  page: number
  pageSize: number
  onPageChange: (page: number) => void
  isLoading: boolean
  isFetching: boolean
  isError: boolean
  isSuccess: boolean
  emptyMessage: string
  emptyAction?: ReactNode
  onRetry: () => void
  entries: EntityDirectoryGridEntry[]
}
