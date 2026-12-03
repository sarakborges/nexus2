import type { NotificationsMenuProps } from './NotificationsMenu.types'
import { FiBell } from 'react-icons/fi'

import { useEffect } from 'react'
import { Link } from 'react-router'

import { FloatingNavigationMenu } from '@/Components/Molecules/FloatingNavigationMenu'
import { NotificationActivityEntry } from '@/Components/Molecules/NotificationActivityEntry'
import { ROUTES } from '@/Constants/routes'
import { Button } from '@/DesignSystem'
import { useMarkActivityNotificationsReadMutation } from '@/Hooks/Activity'
import { useAuthSessionState } from '@/Hooks/Auth'
import { useTranslations } from '@/Hooks/Language'

import './NotificationsMenu.style.scss'

export function NotificationsMenu({
  isOpen,
  onToggle,
  onClose
}: NotificationsMenuProps) {
  const { t } = useTranslations()
  const sessionActivities = useAuthSessionState(
    (state) => state.session?.activities
  )
  const activities = sessionActivities?.slice(0, 8) ?? []
  const unreadCount = activities.filter((activity) => !activity.isRead).length
  const { mutate: markNotificationsRead } =
    useMarkActivityNotificationsReadMutation()

  useEffect(() => {
    if (!isOpen) return
    const unreadIds = (sessionActivities ?? [])
      .slice(0, 8)
      .filter((activity) => !activity.isRead)
      .map((activity) => activity.id)
    if (unreadIds.length > 0) markNotificationsRead(unreadIds)
  }, [isOpen, sessionActivities, markNotificationsRead])

  return (
    <FloatingNavigationMenu
      variant="notifications"
      isOpen={isOpen}
      trigger={
        <Button
        variation="icon"
        type="button"
        aria-label={t('NOTIFICATIONS_BUTTON')}
        aria-expanded={isOpen}
        aria-controls="floating-notifications-menu"
        onClick={onToggle}
      >
        <FiBell aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="floating-navigation__notification-count">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
        </Button>
      }
    >
      <section
          className="floating-navigation__menu floating-navigation__menu--notifications"
          id="floating-notifications-menu"
          aria-label={t('NOTIFICATIONS_TITLE')}
        >
          <header className="floating-navigation__notifications-heading">
            <strong>{t('NOTIFICATIONS_TITLE')}</strong>
            <span>{t('NOTIFICATIONS_RECENT')}</span>
          </header>
          {activities.length === 0 && (
            <p className="floating-navigation__notifications-state">
              {t('NOTIFICATIONS_EMPTY')}
            </p>
          )}
          {activities.map((activity) => (
            <NotificationActivityEntry
              key={activity.id}
              activity={activity}
              onClick={onClose}
            />
          ))}
          <Link
            className="floating-navigation__notifications-all"
            to={ROUTES.home}
            onClick={onClose}
          >
            {t('NOTIFICATIONS_VIEW_FEED')}
          </Link>
      </section>
    </FloatingNavigationMenu>
  )
}
