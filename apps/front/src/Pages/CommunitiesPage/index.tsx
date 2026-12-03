import { useCommunitiesPage } from './useCommunitiesPage'

import { Link } from 'react-router'

import { EntityDirectoryListing } from '@/Components/Organisms/EntityDirectoryListing'
import { ProfileSidebar } from '@/Components/Organisms/ProfileSidebar'
import { AuthenticatedPageState } from '@/Components/Templates/AuthenticatedPageState'
import { SocialPageLayout } from '@/Components/Templates/SocialPageLayout'
import { ROUTES } from '@/Constants/routes'
import { ButtonLink, Tabs } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './CommunitiesPage.style.scss'

export function CommunitiesPage() {
  const { t } = useTranslations()
  const {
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
  } = useCommunitiesPage()

  if (!currentProfile)
    return (
      <AuthenticatedPageState
        isLoading={!isAuthInitialized || communitiesPageQuery.isLoading}
        isError={communitiesPageQuery.isError}
        onRetry={() => void communitiesPageQuery.refetch()}
      />
    )

  return (
    <SocialPageLayout
      sidebar={
        <ProfileSidebar
          profile={currentProfile}
          active="community-list"
          showRelationshipActions={false}
        />
      }
    >
      <EntityDirectoryListing
        header={
          <header className="communities-page__header">
            <h1 className="communities-page__title">
              {t('COMMUNITIES_TITLE')}
            </h1>
            <ButtonLink
              className="communities-page__create-action"
              variation="primary"
              to={ROUTES.createCommunity}
            >
              {t('COMMUNITIES_CREATE')}
            </ButtonLink>
          </header>
        }
        toolbar={
          <Tabs
            ariaLabel={t('COMMUNITIES_TABS_LABEL')}
            value={communityTab}
            onChange={handleCommunityTabChange}
            options={[
              { value: 'all', label: t('COMMUNITIES_TAB_ALL') },
              { value: 'managed', label: t('COMMUNITIES_TAB_MANAGED') }
            ]}
          />
        }
        query={query}
        sort={sort}
        onQueryChange={setQuery}
        onSortChange={setSort}
        totalItems={totalItems}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        isLoading={communitiesPageQuery.isLoading}
        isFetching={communitiesPageQuery.isFetching}
        isError={communitiesPageQuery.isError}
        isSuccess={communitiesPageQuery.isSuccess}
        emptyMessage={t('COMMUNITIES_EMPTY')}
        emptyAction={
          <Link to={`${ROUTES.search}?scope=communities`}>
            {t('COMMUNITIES_EMPTY_SEARCH')}
          </Link>
        }
        onRetry={() => void communitiesPageQuery.refetch()}
        entries={communities.map((community) => ({
          id: community.id,
          name: community.name,
          picture: community.picture,
          href: `${ROUTES.community}/${community.url}`,
          secondaryText: `/community/${community.url}`
        }))}
      />
    </SocialPageLayout>
  )
}
