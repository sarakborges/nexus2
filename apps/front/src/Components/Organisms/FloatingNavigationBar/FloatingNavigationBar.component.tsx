import type { FloatingNavigationBarProps } from './FloatingNavigationBar.types'
import { useFloatingNavigationBar } from './useFloatingNavigationBar'

import { Link, useLocation } from 'react-router'

import { ActionConfirmationModal } from '@/Components/Molecules/ActionConfirmationModal'
import { FloatingNavigationSearch } from '@/Components/Molecules/FloatingNavigationSearch'
import { AccountMenu } from '@/Components/Organisms/AccountMenu'
import { FloatingNavigationSidebar } from '@/Components/Organisms/FloatingNavigationSidebar'
import { NotificationsMenu } from '@/Components/Organisms/NotificationsMenu'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

import './FloatingNavigationBar.style.scss'

export function FloatingNavigationBar({
  onOpenSettings,
  onOpenProfileSettings
}: FloatingNavigationBarProps) {
  const location = useLocation()
  const { t } = useTranslations()
  const {
    isAuthenticated,
    navigationRef,
    activePanel,
    pathname,
    currentProfile,
    profileRoute,
    messagesRoute,
    communitiesRoute,
    isSidebarCollapsed,
    closePanels,
    closeNavigationAfterNavigate,
    collapseSidebar,
    toggleSidebar,
    togglePanel,
    toggleProfileSwitcher,
    profiles,
    hasProfiles,
    currentProfileId,
    isProfileSwitcherOpen,
    profilesLoading,
    profilesError,
    profilesSuccess,
    isSelectionPending,
    isSelectionError,
    isSigningOut,
    isDeletingAccount,
    isDeleteAccountConfirmationOpen,
    requestDeleteAccount,
    cancelDeleteAccount,
    confirmDeleteAccount,
    retryProfiles,
    selectProfile,
    handleOpenSettings,
    handleSignOut
  } = useFloatingNavigationBar({ onOpenSettings })

  if (!isAuthenticated || !hasProfiles) return null

  return (
    <>
      <div className="floating-navigation" ref={navigationRef}>
        <header className="floating-navigation__bar">
          <div className="floating-navigation__content">
            <Link className="floating-navigation__brand" to={ROUTES.home}>
              <img src="/nexus-logo.png" alt="" aria-hidden="true" />
              <span>NEXUS</span>
            </Link>
            <FloatingNavigationSearch
              key={location.pathname + ':' + location.search}
            />
            <span className="floating-navigation__spacer" />
            <div className="floating-navigation__actions">
              <NotificationsMenu
                isOpen={activePanel === 'notifications'}
                onToggle={() => togglePanel('notifications')}
                onClose={closePanels}
              />
              <AccountMenu
                isOpen={activePanel === 'account'}
                onToggle={() => togglePanel('account')}
                profiles={profiles}
                hasProfiles={hasProfiles}
                currentProfileId={currentProfileId}
                currentProfile={currentProfile ?? null}
                profilesLoading={profilesLoading}
                profilesError={profilesError}
                profilesSuccess={profilesSuccess}
                isProfileSwitcherOpen={isProfileSwitcherOpen}
                isSelectionPending={isSelectionPending}
                isSelectionError={isSelectionError}
                isSigningOut={isSigningOut}
                isDeletingAccount={isDeletingAccount}
                onRequestDeleteAccount={requestDeleteAccount}
                onToggleProfileSwitcher={toggleProfileSwitcher}
                onRetryProfiles={retryProfiles}
                onSelectProfile={selectProfile}
                onOpenSettings={handleOpenSettings}
                onOpenProfileSettings={onOpenProfileSettings}
                onSignOut={handleSignOut}
                onClose={closePanels}
              />
            </div>
          </div>
        </header>
      </div>

      <FloatingNavigationSidebar
        pathname={pathname}
        hasCurrentProfile={Boolean(currentProfile?.url)}
        profileRoute={profileRoute}
        messagesRoute={messagesRoute}
        communitiesRoute={communitiesRoute}
        isCollapsed={isSidebarCollapsed}
        onNavigate={closeNavigationAfterNavigate}
        onClosePanels={closePanels}
        onCollapse={collapseSidebar}
        onToggle={toggleSidebar}
      />

      <ActionConfirmationModal
        open={isDeleteAccountConfirmationOpen}
        title={t('ACCOUNT_DELETE_CONFIRM_TITLE')}
        description={t('ACCOUNT_DELETE_CONFIRM_DESCRIPTION')}
        confirmLabel={t('ACCOUNT_DELETE_CONFIRM_ACTION')}
        cancelLabel={t('ACTION_CANCEL')}
        closeLabel={t('SETTINGS_CLOSE')}
        isConfirming={isDeletingAccount}
        onConfirm={confirmDeleteAccount}
        onClose={cancelDeleteAccount}
      />

    </>
  )
}
