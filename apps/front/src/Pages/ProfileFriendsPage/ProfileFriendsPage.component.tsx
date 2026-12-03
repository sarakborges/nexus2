import { useProfileFriendsPage } from './useProfileFriendsPage'

import { Link } from 'react-router'

import { ProfileTypeNotice } from '@/Components/Atoms/ProfileTypeNotice'
import { RelationshipActions } from '@/Components/Molecules/RelationshipActions'
import { EntityDirectoryListing } from '@/Components/Organisms/EntityDirectoryListing'
import { NotFoundState } from '@/Components/Organisms/NotFoundState'
import { ProfileSidebar } from '@/Components/Organisms/ProfileSidebar'
import { AuthenticatedPageState } from '@/Components/Templates/AuthenticatedPageState'
import { SocialPageLayout } from '@/Components/Templates/SocialPageLayout'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

export function ProfileFriendsPage() {
  const { t } = useTranslations()
  const {
    normalized,
    isAuthInitialized,
    profileDirectoryQuery,
    profile,
    currentProfileId,
    viewerRelationship,
    friendRelationshipsByProfileId,
    typeCompatibility,
    canInteract,
    page,
    pageSize,
    setPage,
    query,
    sort,
    setQuery,
    setSort,
    friends,
    totalItems
  } = useProfileFriendsPage()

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
          active="friends"
          relationship={viewerRelationship}
        />
      }
    >
      <EntityDirectoryListing
        header={
          <header className="account-card__header">
            <h1 className="account-card__title">
              {t('PROFILE_FRIENDS_TITLE')}
            </h1>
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
        emptyMessage={t('RELATIONSHIP_FRIENDS_EMPTY')}
        emptyAction={
          currentProfileId === profile.id ? (
            <Link to={`${ROUTES.search}?scope=profiles`}>
              {t('RELATIONSHIP_FRIENDS_EMPTY_SEARCH')}
            </Link>
          ) : undefined
        }
        onRetry={() => void profileDirectoryQuery.refetch()}
        entries={friends.map((friend) => ({
          id: friend.id,
          name: friend.name,
          picture: friend.picture,
          href: `${ROUTES.profile}/${friend.url}`,
          secondaryText: `@${friend.url}`,
          actions: canInteract ? (
            <RelationshipActions
              targetId={friend.id}
              relationship={
                friendRelationshipsByProfileId.get(friend.id) ?? null
              }
            />
          ) : undefined
        }))}
      />
    </SocialPageLayout>
  )
}
