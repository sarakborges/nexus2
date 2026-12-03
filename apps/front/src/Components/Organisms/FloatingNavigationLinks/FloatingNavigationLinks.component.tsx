import type { FloatingNavigationLinksProps } from './FloatingNavigationLinks.types'
import {
  FiGlobe,
  FiHome,
  FiMessageCircle,
  FiUser,
  FiUserCheck,
  FiUsers
} from 'react-icons/fi'

import { Link } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

import './FloatingNavigationLinks.style.scss'

export function FloatingNavigationLinks({
  pathname,
  hasCurrentProfile,
  profileRoute,
  messagesRoute,
  communitiesRoute,
  onNavigate
}: FloatingNavigationLinksProps) {
  const { t } = useTranslations()

  const links = [
    {
      key: 'my-profiles',
      to: ROUTES.myProfiles,
      label: t('NAVIGATION_MY_PROFILES'),
      Icon: FiUsers
    },
    ...(hasCurrentProfile
      ? [
          {
            key: 'home',
            to: ROUTES.home,
            label: t('HOME_TITLE'),
            Icon: FiHome
          },
          ...(profileRoute
            ? [
                {
                  key: 'profile',
                  to: profileRoute,
                  label: t('NAVIGATION_PROFILE'),
                  Icon: FiUser
                }
              ]
            : []),
          ...(messagesRoute
            ? [
                {
                  key: 'messages',
                  to: messagesRoute,
                  label: t('NAVIGATION_MESSAGES'),
                  Icon: FiMessageCircle
                }
              ]
            : []),
          ...(profileRoute
            ? [
                {
                  key: 'friends',
                  to: profileRoute + '/friends',
                  label: t('PROFILE_FRIENDS_LINK'),
                  Icon: FiUserCheck
                }
              ]
            : []),
          ...(communitiesRoute
            ? [
                {
                  key: 'communities',
                  to: communitiesRoute,
                  label: t('COMMUNITIES_TITLE'),
                  Icon: FiGlobe
                }
              ]
            : [])
        ]
      : [])
  ]

  return (
    <nav
      className="floating-navigation__sidebar-links"
      aria-label={t('NAVIGATION_LABEL')}
    >
      {links.map(({ key, to, label, Icon }) => (
        <Link
          key={key}
          className="floating-navigation__sidebar-link"
          to={to}
          aria-label={label}
          title={label}
          aria-current={pathname === to ? 'page' : undefined}
          onClick={onNavigate}
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  )
}
