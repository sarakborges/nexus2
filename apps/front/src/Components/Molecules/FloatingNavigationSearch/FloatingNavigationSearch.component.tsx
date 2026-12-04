import { useFloatingNavigationSearch } from './useFloatingNavigationSearch'
import type { SearchScope } from '@nexus/common'
import { FiSearch } from 'react-icons/fi'

import { Button, Input, Select } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './FloatingNavigationSearch.style.scss'

export type FloatingNavigationSearchProps = {
  variant?: 'navigation' | 'page'
}

export function FloatingNavigationSearch({
  variant = 'navigation'
}: FloatingNavigationSearchProps) {
  const { t } = useTranslations()
  const {
    searchText,
    searchScope,
    setSearchText,
    setSearchScope,
    handleSearch
  } = useFloatingNavigationSearch()

  return (
    <form
      className={`floating-navigation__search-form${
        variant === "page" ? " floating-navigation__search-form--page" : ""
      }`}
      role="search"
      onSubmit={handleSearch}
    >
      <div className="floating-navigation__search-input">
        <Input
          className="floating-navigation__search-input-control"
          type="search"
          aria-label={t('SEARCH_PLACEHOLDER')}
          placeholder={t('SEARCH_PLACEHOLDER')}
          maxLength={120}
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>
      <div className="floating-navigation__search-scope">
        <Select
          aria-label={t('SEARCH_SCOPE_LABEL')}
          value={searchScope}
          onChange={(event) =>
            setSearchScope(event.target.value as SearchScope)
          }
        >
          <option value="all">{t('SEARCH_SCOPE_ALL')}</option>
          <option value="profiles">{t('SEARCH_SCOPE_PROFILES')}</option>
          <option value="communities">{t('SEARCH_SCOPE_COMMUNITIES')}</option>
        </Select>
      </div>
      <Button variation="icon" type="submit" aria-label={t('SEARCH_SUBMIT')}>
        <FiSearch aria-hidden="true" />
      </Button>
    </form>
  )
}
