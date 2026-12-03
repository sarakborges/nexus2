import type { FloatingNavigationSidebarProps } from './FloatingNavigationSidebar.types'
import { FiMenu } from 'react-icons/fi'

import { Button } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'
import { FloatingNavigationLinks } from '@/Components/Organisms/FloatingNavigationLinks'

import './FloatingNavigationSidebar.style.scss'

export function FloatingNavigationSidebar({
  pathname,
  hasCurrentProfile,
  profileRoute,
  messagesRoute,
  communitiesRoute,
  isCollapsed,
  onNavigate,
  onClosePanels,
  onCollapse,
  onToggle
}: FloatingNavigationSidebarProps) {
  const { t } = useTranslations()

  return (
    <>
      {!isCollapsed && (
        <Button
          className="floating-navigation-sidebar__backdrop"
          variation="backdrop"
          type="button"
          aria-label={t('SETTINGS_CLOSE')}
          onClick={() => {
            onClosePanels()
            onCollapse()
          }}
        />
      )}
      <aside
        className={[
          'floating-navigation-sidebar',
          isCollapsed ? 'is-collapsed' : null
        ]
          .filter(Boolean)
          .join(' ')}
        id="floating-navigation-sidebar"
        aria-label={t('NAVIGATION_LABEL')}
      >
        <FloatingNavigationLinks
          pathname={pathname}
          hasCurrentProfile={hasCurrentProfile}
          profileRoute={profileRoute}
          messagesRoute={messagesRoute}
          communitiesRoute={communitiesRoute}
          onNavigate={onNavigate}
        />
        <Button
          className="floating-navigation-sidebar__toggle"
          variation="navigation"
          type="button"
          aria-label={
            isCollapsed
              ? t('NAVIGATION_EXPAND_MENU')
              : t('NAVIGATION_COLLAPSE_MENU')
          }
          aria-expanded={!isCollapsed}
          aria-controls="floating-navigation-sidebar"
          onClick={onToggle}
        >
          <FiMenu aria-hidden="true" />
          <span>
            {isCollapsed
              ? t('NAVIGATION_EXPAND_MENU')
              : t('NAVIGATION_COLLAPSE_MENU')}
          </span>
        </Button>
      </aside>
    </>
  )
}
