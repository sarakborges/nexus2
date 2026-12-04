import type { HomePageActivityEntryProps } from './HomePageActivityEntry.types'

import { Link } from 'react-router'

import { AccountIdentityLink } from '@/Components/Molecules/AccountIdentityLink'
import { ROUTES } from '@/Constants/routes'
import { RichTextContent } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './HomePageActivityEntry.style.scss'

export function HomePageActivityEntry({
  activity,
  formatDate,
  onClick
}: HomePageActivityEntryProps) {
  const { t } = useTranslations()
  const profileHref = `${ROUTES.profile}/${activity.profile.url}`

  const description = (() => {
    switch (activity.type) {
      case 'friend_connected':
        return {
          prefix: t('HOME_ACTIVITY_FRIEND_CONNECTOR'),
          href: `${ROUTES.profile}/${activity.friend.url}`,
          label: activity.friend.name,
          suffix: ''
        }
      case 'community_created':
        return {
          prefix: t('HOME_ACTIVITY_CREATED_COMMUNITY'),
          href: `${ROUTES.community}/${activity.community.url}`,
          label: activity.community.name,
          suffix: '.'
        }
      case 'community_membership':
        return {
          prefix: t(
            activity.role === 'owner'
              ? 'HOME_ACTIVITY_COMMUNITY_OWNER'
              : activity.role === 'moderator'
                ? 'HOME_ACTIVITY_COMMUNITY_MODERATOR'
                : 'HOME_ACTIVITY_COMMUNITY_MEMBER'
          ),
          href: `${ROUTES.community}/${activity.community.url}`,
          label: activity.community.name,
          suffix: ''
        }
      default:
        return null
    }
  })()

  return (
    <article className="home-page__activity-item">
      <header>
        <AccountIdentityLink
          to={profileHref}
          name={activity.profile.name}
          picture={activity.profile.picture}
          secondary={`@${activity.profile.url}`}
          className="home-page__activity-header"
          avatarClassName="home-page__activity-avatar"
          copyClassName="home-page__activity-author"
          nameClassName="home-page__activity-author-name"
          secondaryClassName="home-page__activity-author-url"
          title={activity.profile.name}
          ariaLabel={activity.profile.name}
          onClick={onClick}
        >
          <time dateTime={new Date(activity.updatedAt).toISOString()}>
            {formatDate(activity.updatedAt)}
          </time>
        </AccountIdentityLink>
      </header>
      {activity.type === 'profile_post' ? (
        <RichTextContent
          className="home-page__activity-post"
          html={activity.content}
        />
      ) : (
        description && (
          <p className="home-page__activity-description">
            <span>{description.prefix} </span>
            <Link to={description.href} onClick={onClick}>{description.label}</Link>
            {description.suffix}
          </p>
        )
      )}
    </article>
  )
}
