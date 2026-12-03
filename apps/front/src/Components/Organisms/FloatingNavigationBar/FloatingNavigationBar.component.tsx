import type { FloatingNavigationBarProps } from './FloatingNavigationBar.types'
import { useFloatingNavigationBar } from './useFloatingNavigationBar'
import { FiMenu } from 'react-icons/fi'

import { Link, useLocation } from 'react-router'

import { ActionConfirmationModal } from '@/Components/Molecules/ActionConfirmationModal'
import { FloatingNavigationSearch } from '@/Components/Molecules/FloatingNavigationSearch'
import { AccountMenu } from '@/Components/Organisms/AccountMenu'
import { FloatingNavigationLinks } from '@/Components/Organisms/FloatingNavigationLinks'
import { NotificationsMenu } from '@/Components/Organisms/NotificationsMenu'
import { ROUTES } from '@/Constants/routes'
import { Button } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './FloatingNavigationBar.style.scss'

export function FloatingNavigationBar({
  onOpenSettings,
  onOpenProfileSettings
}: FloatingNavigationBarProps) {
  const { t } = useTranslations()
  const location = useLocation()
  const {
    isAuthenticated,
    navigationRef,
    activePanel,
    pathname,
    currentProfile,
    profileRoute,
    messagesRoute,
    communitiesRoute,
    editProfileRoute,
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
    <div
      className={`floating-navigation ${isSidebarCollapsed ? 'is-collapsed' : ''}`}
      ref={navigationRef}
    >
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
              editProfileRoute={editProfileRoute}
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
      {!isSidebarCollapsed && (
        <Button
          className="floating-navigation__sidebar-backdrop"
          variation="backdrop"
          type="button"
          aria-label={t('SETTINGS_CLOSE')}
          onClick={() => {
            closePanels()
            collapseSidebar()
          }}
        />
      )}
      <aside
        className="floating-navigation__sidebar"
        id="floating-navigation-sidebar"
        aria-label={t('NAVIGATION_LABEL')}
      >
        <FloatingNavigationLinks
          pathname={pathname}
          hasCurrentProfile={Boolean(currentProfile?.url)}
          profileRoute={profileRoute}
          messagesRoute={messagesRoute}
          communitiesRoute={communitiesRoute}
          onNavigate={closeNavigationAfterNavigate}
        />
        <Button
          className="floating-navigation__sidebar-toggle"
          variation="navigation"
          type="button"
          aria-label={
            isSidebarCollapsed
              ? t('NAVIGATION_EXPAND_MENU')
              : t('NAVIGATION_COLLAPSE_MENU')
          }
          aria-expanded={!isSidebarCollapsed}
          aria-controls="floating-navigation-sidebar"
          onClick={toggleSidebar}
        >
          <FiMenu aria-hidden="true" />
          <span>
            {isSidebarCollapsed
              ? t('NAVIGATION_EXPAND_MENU')
              : t('NAVIGATION_COLLAPSE_MENU')}
          </span>
        </Button>
      </aside>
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
    </div>
  )
}
