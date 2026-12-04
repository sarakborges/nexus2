import type { AccountMenuProps } from './AccountMenu.types'
import type { IconType } from 'react-icons'
import {
  FiChevronDown,
  FiEdit3,
  FiGlobe,
  FiLogOut,
  FiSettings,
  FiSliders,
  FiTrash2,
  FiUser,
  FiUserPlus,
  FiUsers
} from 'react-icons/fi'

import { IdentityAvatar } from '@/Components/Atoms/IdentityAvatar'
import { FloatingNavigationMenu } from '@/Components/Molecules/FloatingNavigationMenu'
import { ROUTES } from '@/Constants/routes'
import { Button, ButtonLink } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './AccountMenu.style.scss'

type AccountMenuLinkItem = {
  kind: 'link'
  key: string
  label: string
  Icon: IconType
  to: string
  state?: { ownerProfileId: string }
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
  currentProfile,
  isSigningOut,
  isDeletingAccount,
  onRequestDeleteAccount,
  onOpenSettings,
  onOpenProfileSettings,
  onSignOut,
  onClose
}: AccountMenuProps) {
  const { t } = useTranslations()
  const sections: AccountMenuItem[][] = []

  if (currentProfile) {
    sections.push([
      {
        kind: 'link',
        key: 'edit-profile',
        to: ROUTES.profile + '/' + currentProfile.url + '/edit',
        label: t('PROFILE_EDIT'),
        Icon: FiEdit3
      },
      {
        kind: 'link',
        key: 'create-community',
        to: ROUTES.createCommunity,
        state: { ownerProfileId: currentProfile.id },
        label: t('COMMUNITIES_CREATE'),
        Icon: FiGlobe
      },
      {
        kind: 'action',
        key: 'profile-settings',
        label: t('PROFILE_SETTINGS_TITLE'),
        Icon: FiSliders,
        onSelect: () => {
          onClose()
          onOpenProfileSettings()
        }
      }
    ])
  }

  sections.push([
    {
      kind: 'link',
      key: 'my-profiles',
      to: ROUTES.myProfiles,
      label: t('NAVIGATION_MY_PROFILES'),
      Icon: FiUsers
    },
    {
      kind: 'link',
      key: 'create-profile',
      to: ROUTES.createProfile,
      label: t('CREATE_PROFILE_ACTION'),
      Icon: FiUserPlus
    },
    {
      kind: 'action',
      key: 'display-settings',
      label: t('DISPLAY_SETTINGS_TITLE'),
      Icon: FiSettings,
      onSelect: () => {
        onClose()
        onOpenSettings()
      }
    },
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
  ])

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
        className="account-menu"
        id="floating-account-menu"
        role="menu"
        aria-label={t('NAVIGATION_ACCOUNT_MENU')}
      >
        {sections.map((section, sectionIndex) => (
          <div
            className="account-menu__section"
            key={`section-${sectionIndex}`}
          >
            {section.map((item) => {
              const content = (
                <>
                  <item.Icon aria-hidden="true" />
                  <span>{item.label}</span>
                </>
              )

              if (item.kind === 'link') {
                return (
                  <ButtonLink
                    key={item.key}
                    variation="menu"
                    to={item.to}
                    state={item.state}
                    role="menuitem"
                    onClick={onClose}
                  >
                    {content}
                  </ButtonLink>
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
