import type { NotificationActivityEntryProps } from './NotificationActivityEntry.types'

import { HomePageActivityEntry } from '@/Components/Molecules/HomePageActivityEntry'
import { useTranslations } from '@/Hooks/Language'

export function NotificationActivityEntry({
  activity,
  onClick
}: NotificationActivityEntryProps) {
  const { language } = useTranslations()
  const formatDate = (timestamp: number) =>
    new Intl.DateTimeFormat(language, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(timestamp)

  return (
    <HomePageActivityEntry
      activity={activity}
      formatDate={formatDate}
      onClick={onClick}
    />
  )
}
