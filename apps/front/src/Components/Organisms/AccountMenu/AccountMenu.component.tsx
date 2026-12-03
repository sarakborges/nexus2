import type { AccountMenuProps } from './AccountMenu.types'
import type { IconType } from 'react-icons'
import {
  FiChevronDown,
  FiCopy,
  FiEdit3,
  FiLogOut,
  FiPlusCircle,
  FiSettings,
  FiSliders,
  FiTrash2,
  FiUser,
  FiUserPlus
} from 'react-icons/fi'

import { Link } from 'react-router'

import { IdentityAvatar } from '@/Components/Atoms/IdentityAvatar'
import { FloatingNavigationMenu } from '@/Components/Molecules/FloatingNavigationMenu'
import { ProfileSwitcher } from '@/Components/Organisms/ProfileSwitcher'
import { ROUTES } from '@/Constants/routes'
import { Button } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'
import { getProfileDuplicationLocationState } from '@/Utils/profileDuplication.utils'

import './AccountMenu.style.scss'

type AccountMenuLinkItem = {
  kind: 'link'
  key: string
  label: string
  Icon: IconType
  to: string
  state?: ReturnType<typeof getProfileDuplicationLocationState>
}

type AccountMenuActionItem = {
  kind: 'action'
  key: string
  label: string
  Icon: IconType
  onSelect: () => void
  disabled?: boolean
  isDanger?: boolean
}

type AccountMenuItem = AccountMenuLinkItem | AccountMenuActionItem

export function AccountMenu({
  isOpen,
  onToggle,
  profiles,
  hasProfiles,
  currentProfileId,
  currentProfile,
  editProfileRoute,
  profilesLoading,
  profilesError,
  profilesSuccess,
  isProfileSwitcherOpen,
  isSelectionPending,
  isSelectionError,
  isSigningOut,
  isDeletingAccount,
  onRequestDeleteAccount,
  onToggleProfileSwitcher,
  onRetryProfiles,
  onSelectProfile,
  onOpenSettings,
  onOpenProfileSettings,
  onSignOut,
  onClose
}: AccountMenuProps) {
  const { t } = useTranslations()

  const groups: AccountMenuItem[][] = [
    [
      ...(editProfileRoute
        ? [
            {
              kind: 'link' as const,
              key: 'edit-profile',
              to: editProfileRoute,
              label: t('PROFILE_EDIT'),
              Icon: FiEdit3
            }
          ]
        : []),
      ...(currentProfile
        ? [
            {
              kind: 'link' as const,
              key: 'duplicate-profile',
              to: ROUTES.createProfile,
              state: getProfileDuplicationLocationState(currentProfile),
              label: t('PROFILE_DUPLICATE'),
              Icon: FiCopy
            }
          ]
        : [])
    ],
    [
      {
        kind: 'link',
        key: 'create-profile',
        to: ROUTES.createProfile,
        label: t('HOME_CREATE_PROFILE'),
        Icon: FiUserPlus
      },
      {
        kind: 'link',
        key: 'create-community',
        to: ROUTES.createCommunity,
        label: t('COMMUNITIES_CREATE'),
        Icon: FiPlusCircle
      }
    ],
    [
      ...(currentProfile
        ? [
            {
              kind: 'action' as const,
              key: 'profile-settings',
              label: t('PROFILE_SETTINGS_TITLE'),
              Icon: FiSliders,
              onSelect: () => {
                onClose()
                onOpenProfileSettings()
              }
            }
          ]
        : []),
      {
        kind: 'action',
        key: 'display-settings',
        label: t('DISPLAY_SETTINGS_TITLE'),
        Icon: FiSettings,
        onSelect: () => {
          onClose()
          onOpenSettings()
        }
      }
    ],
    [
      {
        kind: 'action',
        key: 'delete-account',
        label: t('ACCOUNT_DELETE'),
        Icon: FiTrash2,
        disabled: isDeletingAccount,
        isDanger: true,
        onSelect: onRequestDeleteAccount
      },
      {
        kind: 'action',
        key: 'sign-out',
        label: isSigningOut ? t('NAVIGATION_SIGNING_OUT') : t('AUTH_SIGN_OUT'),
        Icon: FiLogOut,
        disabled: isSigningOut,
        isDanger: true,
        onSelect: onSignOut
      }
    ]
  ]

  return (
    <FloatingNavigationMenu
      variant="account"
      isOpen={isOpen}
      trigger={
        <Button
          className="floating-navigation__account-trigger"
          variation="toolbar"
          mobileIconOnly
          type="button"
          aria-label={t('NAVIGATION_ACCOUNT_MENU')}
          aria-expanded={isOpen}
          aria-controls="floating-account-menu"
          onClick={onToggle}
        >
          {currentProfile ? (
            <IdentityAvatar
              size="navigation"
              name={currentProfile.name}
              picture={currentProfile.picture}
            />
          ) : (
            <FiUser
              className="floating-navigation__account-icon"
              aria-hidden="true"
            />
          )}
          <FiChevronDown
            className="floating-navigation__account-chevron"
            aria-hidden="true"
          />
        </Button>
      }
    >
      <div
        className="floating-navigation__menu floating-navigation__menu--account"
        id="floating-account-menu"
        role="menu"
        aria-label={t('NAVIGATION_ACCOUNT_MENU')}
      >
        {groups.map((group, groupIndex) => (
          <div className="floating-navigation__menu-group" key={groupIndex}>
            {groupIndex === 0 && (
              <ProfileSwitcher
                profiles={profiles}
                hasProfiles={hasProfiles}
                currentProfileId={currentProfileId}
                isOpen={isProfileSwitcherOpen}
                isSelectionPending={isSelectionPending}
                isSelectionError={isSelectionError}
                profilesLoading={profilesLoading}
                profilesError={profilesError}
                profilesSuccess={profilesSuccess}
                onToggle={onToggleProfileSwitcher}
                onRetry={onRetryProfiles}
                onSelect={onSelectProfile}
              />
            )}
            {group.map((item) => {
              const content = (
                <>
                  <item.Icon aria-hidden="true" />
                  <span>{item.label}</span>
                </>
              )
  
              if (item.kind === 'link') {
                return (
                  <Link
                    key={item.key}
                    className="floating-navigation__menu-item"
                    to={item.to}
                    state={item.state}
                    role="menuitem"
                    onClick={onClose}
                  >
                    {content}
                  </Link>
                )
              }
  
              return (
                <Button
                  key={item.key}
                  variation={item.isDanger ? 'menu-danger' : 'menu'}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={item.onSelect}
                >
                  {content}
                </Button>
              )
            })}
          </div>
        ))}
      </div>
    </FloatingNavigationMenu>
  )
}
