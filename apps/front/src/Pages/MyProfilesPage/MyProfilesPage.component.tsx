import { useMyProfilesPage } from './useMyProfilesPage'

import { AccountCard } from '@/Components/Atoms/AccountCard'
import { ActionConfirmationModal } from '@/Components/Molecules/ActionConfirmationModal'
import { ProfileListEntry } from '@/Components/Molecules/ProfileListEntry'
import { Pagination } from '@/Components/Molecules/Pagination'
import { RequestState } from '@/Components/Molecules/RequestState'
import { AuthenticatedPageState } from '@/Components/Templates/AuthenticatedPageState'
import { AuthenticatedPageTemplate } from '@/Components/Templates/AuthenticatedPageTemplate'
import { ROUTES } from '@/Constants/routes'
import { ButtonLink } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './MyProfilesPage.style.scss'

export function MyProfilesPage() {
  const { t } = useTranslations()
  const {
    isAuthInitialized,
    currentProfileId,
    currentProfile,
    profilesQuery,
    profiles,
    page,
    pageSize,
    setPage,
    isDeletingProfile,
    profileToDelete,
    requestDeleteProfile,
    cancelDeleteProfile,
    confirmDeleteProfile,
    setCurrentProfile,
    isSettingCurrentProfile
  } = useMyProfilesPage()

  if (!isAuthInitialized || profilesQuery.isLoading) {
    return <AuthenticatedPageState isLoading />
  }
  if (profilesQuery.isError) {
    return (
      <AuthenticatedPageState
        isError
        onRetry={() => void profilesQuery.refetch()}
      />
    )
  }

  const totalItems = profilesQuery.data?.totalItems ?? 0
  const activeProfileId = currentProfile?.id ?? currentProfileId
  const otherProfiles = profiles.filter(
    (profile) => profile.id !== activeProfileId
  )

  return (
    <AuthenticatedPageTemplate>
      <div className="my-profiles-page__layout">
        <header className="account-card__header">
          <div>
            <h1 className="account-card__title">{t('HOME_PROFILES_TITLE')}</h1>
            <p className="account-card__description">
              {t('MY_PROFILES_DESCRIPTION')}
            </p>
          </div>
          <ButtonLink to={ROUTES.createProfile} variation="primary">
            {t('CREATE_PROFILE_ACTION')}
          </ButtonLink>
        </header>

        <AccountCard className="my-profiles-page">
          {!currentProfileId && profiles.length > 0 && (
            <p className="my-profiles-page__notice" role="status">
              {t('MY_PROFILES_NO_CURRENT_PROFILE')}
            </p>
          )}

          <RequestState
            isEmpty={
              profilesQuery.isSuccess &&
              !currentProfile &&
              profiles.length === 0
            }
            emptyMessage={t('HOME_PROFILES_EMPTY')}
            onRetry={() => void profilesQuery.refetch()}
          >
            <div className="my-profiles-page__list">
              {currentProfile && (
                <section className="my-profiles-page__section my-profiles-page__section--current">
                  <h2 className="my-profiles-page__section-title">
                    {t('HOME_CURRENT_PROFILE')}
                  </h2>
                  <ProfileListEntry
                    profile={currentProfile}
                    isCurrent
                    isDeleting={isDeletingProfile}
                    onDelete={requestDeleteProfile}
                  />
                </section>
              )}

              {otherProfiles.length > 0 && (
                <section className="my-profiles-page__section">
                  <h2 className="my-profiles-page__section-title">
                    {t('MY_PROFILES_OTHER_PROFILES')}
                  </h2>
                  <div className="my-profiles-page__entries">
                    {otherProfiles.map((profile) => (
                      <ProfileListEntry
                        key={profile.id}
                        profile={profile}
                        isDeleting={isDeletingProfile}
                        isSettingCurrent={isSettingCurrentProfile}
                        onSetCurrent={() => setCurrentProfile(profile.id)}
                        onDelete={requestDeleteProfile}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </RequestState>

          {totalItems > 0 && (
            <Pagination
              page={page}
              pageSize={pageSize}
              totalItems={totalItems}
              onPageChange={setPage}
            />
          )}
        </AccountCard>
      </div>

      <ActionConfirmationModal
        open={Boolean(profileToDelete)}
        title={t('PROFILE_DELETE_CONFIRM_TITLE')}
        description={t('PROFILE_DELETE_CONFIRM_DESCRIPTION')}
        confirmLabel={t('PROFILE_DELETE_CONFIRM_ACTION')}
        cancelLabel={t('ACTION_CANCEL')}
        closeLabel={t('SETTINGS_CLOSE')}
        isConfirming={isDeletingProfile}
        onConfirm={confirmDeleteProfile}
        onClose={cancelDeleteProfile}
      />
    </AuthenticatedPageTemplate>
  )
}
