import type { EntityDirectoryListingProps } from './EntityDirectoryListing.types'

import { PaginatedListControls } from '@/Components/Molecules/PaginatedListControls'
import { Pagination } from '@/Components/Molecules/Pagination'
import { RequestState } from '@/Components/Molecules/RequestState'
import { EntityDirectoryGrid } from '@/Components/Organisms/EntityDirectoryGrid'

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
