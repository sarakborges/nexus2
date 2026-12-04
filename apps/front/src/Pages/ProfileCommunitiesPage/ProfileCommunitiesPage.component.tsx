import { useProfileCommunitiesPage } from './useProfileCommunitiesPage'

import { FiPlusCircle } from 'react-icons/fi'
import { Link } from 'react-router'

import { ProfileTypeNotice } from '@/Components/Atoms/ProfileTypeNotice'
import { EntityDirectoryListing } from '@/Components/Organisms/EntityDirectoryListing'
import { NotFoundState } from '@/Components/Organisms/NotFoundState'
import { ProfileSidebar } from '@/Components/Organisms/ProfileSidebar'
import { AuthenticatedPageState } from '@/Components/Templates/AuthenticatedPageState'
import { SocialPageLayout } from '@/Components/Templates/SocialPageLayout'
import { ROUTES } from '@/Constants/routes'
import { ButtonLink } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

export function ProfileCommunitiesPage() {
  const { t } = useTranslations()
  const {
    normalized,
    isAuthInitialized,
    profileDirectoryQuery,
    profile,
    isOwner,
    viewerRelationship,
    typeCompatibility,
    page,
    pageSize,
    setPage,
    query,
    sort,
    setQuery,
    setSort,
    communities,
    totalItems
  } = useProfileCommunitiesPage()

  if (!normalized) return <NotFoundState />
  if (!isAuthInitialized || profileDirectoryQuery.isLoading) {
    return <AuthenticatedPageState isLoading />
  }
  if (profileDirectoryQuery.isError) {
    return (
      <AuthenticatedPageState
        isError
        onRetry={() => void profileDirectoryQuery.refetch()}
      />
    )
  }
  if (!profile) return <NotFoundState />

  return (
    <SocialPageLayout
      sidebar={
        <ProfileSidebar
          profile={profile}
          active="communities"
          relationship={viewerRelationship}
        />
      }
    >
      <EntityDirectoryListing
        header={
          <header className="account-card__header">
            <h1 className="account-card__title">
              {t('PROFILE_COMMUNITIES_TITLE')}
            </h1>
            {isOwner && (
              <ButtonLink
                to={ROUTES.createCommunity}
                state={{ ownerProfileId: profile.id }}
                variation="primary"
              >
                <FiPlusCircle aria-hidden="true" />
                {t('COMMUNITIES_CREATE')}
              </ButtonLink>
            )}
          </header>
        }
        query={query}
        sort={sort}
        onQueryChange={setQuery}
        onSortChange={setSort}
        notice={
          <ProfileTypeNotice
            isVisible={
              !typeCompatibility.isChecking && !typeCompatibility.isCompatible
            }
            message={t('PROFILE_TYPE_MISMATCH_NOTICE')}
          />
        }
        totalItems={totalItems}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        isLoading={profileDirectoryQuery.isLoading}
        isFetching={profileDirectoryQuery.isFetching}
        isError={profileDirectoryQuery.isError}
        isSuccess={profileDirectoryQuery.isSuccess}
        emptyMessage={t('PROFILE_COMMUNITIES_EMPTY')}
        emptyAction={
          isOwner ? (
            <Link to={`${ROUTES.search}?scope=communities`}>
              {t('PROFILE_COMMUNITIES_DISCOVER')}
            </Link>
          ) : undefined
        }
        onRetry={() => void profileDirectoryQuery.refetch()}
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
