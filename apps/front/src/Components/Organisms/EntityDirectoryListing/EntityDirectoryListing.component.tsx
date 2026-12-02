import type { ReactNode } from 'react'
import type { ListSort } from '@nexus/common'
import type { EntityDirectoryGridEntry } from '@/Components/Organisms/EntityDirectoryGrid/EntityDirectoryGrid.types'

import { Pagination } from '@/Components/Molecules/Pagination'
import { PaginatedListControls } from '@/Components/Molecules/PaginatedListControls'
import { RequestState } from '@/Components/Molecules/RequestState'
import { EntityDirectoryGrid } from '@/Components/Organisms/EntityDirectoryGrid'

type EntityDirectoryListingProps = {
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

export function EntityDirectoryListing({
  header,
  toolbar,
  notice,
  query,
  sort,
  onQueryChange,
  onSortChange,
  totalItems,
  page,
  pageSize,
  onPageChange,
  isLoading,
  isFetching,
  isError,
  isSuccess,
  emptyMessage,
  emptyAction,
  onRetry,
  entries
}: EntityDirectoryListingProps) {
  return (
    <div className="social-page__content-stack">
      {header}
      {toolbar}
      {totalItems > 0 && (
        <PaginatedListControls
          key={query}
          query={query}
          sort={sort}
          onQueryChange={onQueryChange}
          onSortChange={onSortChange}
        />
      )}
      {notice}
      <RequestState
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        isEmpty={isSuccess && totalItems === 0}
        emptyMessage={emptyMessage}
        emptyAction={emptyAction}
        onRetry={onRetry}
      >
        <EntityDirectoryGrid entries={entries} />
      </RequestState>
      {totalItems > 0 && (
        <Pagination
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={onPageChange}
        />
      )}
    </div>
  )
}
