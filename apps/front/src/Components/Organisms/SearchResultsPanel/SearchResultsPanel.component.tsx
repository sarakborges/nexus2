import type { SearchResultsPanelProps } from './SearchResultsPanel.types'
import { getSearchResultDetails } from './searchResult.utils'
import type { SearchResultItem as SearchEntityResult } from '@nexus/common'

import { FloatingNavigationSearch } from '@/Components/Molecules/FloatingNavigationSearch'
import { ListSortSelect } from '@/Components/Molecules/ListSortSelect'
import { Pagination } from '@/Components/Molecules/Pagination'
import { RequestState } from '@/Components/Molecules/RequestState'
import { SearchResultItem } from '@/Components/Molecules/SearchResultItem'
import { useTranslations } from '@/Hooks/Language'

import './SearchResultsPanel.style.scss'

export function SearchResultsPanel({
  query,
  isLoading,
  isError,
  isSuccess,
  results,
  totalItems,
  page,
  pageSize,
  sort,
  onSortChange,
  onPageChange,
  onRetry
}: SearchResultsPanelProps) {
  const { t } = useTranslations()

  return (
    <section className="search-results-panel">
      <header className="search-results-panel__header">
        <div>
          <h1>{t('SEARCH_TITLE')}</h1>
          {query && <p>{t('SEARCH_QUERY_LABEL', { query })}</p>}
        </div>
        {isSuccess && (
          <span className="search-results-panel__count">
            {t('SEARCH_RESULTS_COUNT', { count: totalItems })}
          </span>
        )}
      </header>

      <div className="search-results-panel__content">
        <div className="search-results-panel__controls">
          <FloatingNavigationSearch variant="page" />
          <ListSortSelect value={sort} onChange={onSortChange} />
        </div>

        <RequestState
          isLoading={isLoading}
          isError={isError}
          isEmpty={isSuccess && totalItems === 0}
          loadingMessage={t('SEARCH_LOADING')}
          errorMessage={t('SEARCH_FAILED')}
          emptyMessage={t('SEARCH_NO_RESULTS')}
          retryLabel={t('SEARCH_RETRY')}
          onRetry={onRetry}
        >
          {results.length > 0 && (
            <div className="search-results-panel__results">
              {results.map((item: SearchEntityResult) => {
                const result = getSearchResultDetails(item)
                return (
                  <SearchResultItem
                    key={`${result.kind}:${result.id}`}
                    name={result.name}
                    picture={result.picture}
                    address={result.address}
                    href={result.href}
                    about={result.about}
                    kindLabel={t(
                      result.kind === 'profile'
                        ? 'SEARCH_PROFILE'
                        : 'SEARCH_COMMUNITY'
                    )}
                  />
                )
              })}
            </div>
          )}
        </RequestState>

        <Pagination
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={onPageChange}
        />
      </div>
    </section>
  )
}
