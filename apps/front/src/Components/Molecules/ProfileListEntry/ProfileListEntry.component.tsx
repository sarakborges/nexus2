import type { ProfileListEntryProps } from './ProfileListEntry.types'
import {
  FiBell,
  FiCopy,
  FiEdit3,
  FiGlobe,
  FiTrash2,
  FiUserCheck,
  FiUsers
} from 'react-icons/fi'

import { Link } from 'react-router'

import { Button, ButtonLink } from '@/DesignSystem'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'
import { getProfileDuplicationLocationState } from '@/Utils/profileDuplication.utils'

import './ProfileListEntry.style.scss'

export function ProfileListEntry({
  profile,
  isCurrent = false,
  isDeleting = false,
  isSettingCurrent = false,
  onSetCurrent,
  onDelete
}: ProfileListEntryProps) {
  const { language, t } = useTranslations()
  const dateFormatter = new Intl.DateTimeFormat(language, {
    dateStyle: 'medium'
  })
  const createdAt = dateFormatter.format(new Date(profile.createdAt))
  const lastActivity = dateFormatter.format(
    new Date(profile.lastActivity || profile.createdAt)
  )

  return (
    <article
      className={[
        'profile-list-entry',
        isCurrent ? 'profile-list-entry--current' : null
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="profile-list-entry__avatar">
        {profile.picture ? (
          <img
            src={profile.picture}
            alt={t('PROFILE_PICTURE_ALT', { name: profile.name })}
            loading="lazy"
          />
        ) : (
          <span aria-hidden="true">
            {profile.name.trim().charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div className="profile-list-entry__identity">
        <Link
          className="profile-list-entry__name"
          to={ROUTES.profile + '/' + profile.url}
        >
          {profile.name}
        </Link>
        <span className="profile-list-entry__handle">@{profile.url}</span>
        <time
          className="profile-list-entry__created"
          dateTime={new Date(profile.createdAt).toISOString()}
        >
          {t('MY_PROFILES_CREATED_AT', { date: createdAt })}
        </time>
        <time
          className="profile-list-entry__activity"
          dateTime={new Date(
            profile.lastActivity || profile.createdAt
          ).toISOString()}
        >
          {t('MY_PROFILES_LAST_ACTIVITY', { date: lastActivity })}
        </time>
      </div>

      <dl className="profile-list-entry__statistics">
        <div className="profile-list-entry__stat">
          <dt>
            <FiUsers aria-hidden="true" />
            <span>{t('PROFILE_FRIENDS_TITLE')}</span>
          </dt>
          <dd>{profile.friendsCount ?? 0}</dd>
        </div>
        <div className="profile-list-entry__stat">
          <dt>
            <FiGlobe aria-hidden="true" />
            <span>{t('PROFILE_COMMUNITIES_TITLE')}</span>
          </dt>
          <dd>{profile.communitiesCount ?? 0}</dd>
        </div>
        <div className="profile-list-entry__stat">
          <dt>
            <FiBell aria-hidden="true" />
            <span>{t('NOTIFICATIONS_TITLE')}</span>
          </dt>
          <dd>{profile.notificationsCount ?? 0}</dd>
        </div>
      </dl>

      <div className="profile-list-entry__actions">
        {onSetCurrent && (
          <Button
            variation="icon-transparent"
            type="button"
            disabled={isSettingCurrent || isDeleting}
            title={t('MY_PROFILES_SET_CURRENT')}
            aria-label={t('MY_PROFILES_SET_CURRENT')}
            onClick={onSetCurrent}
          >
            <FiUserCheck aria-hidden="true" />
          </Button>
        )}
        <ButtonLink
          variation="icon-transparent"
          to={ROUTES.createProfile}
          state={getProfileDuplicationLocationState(profile)}
          title={t('PROFILE_DUPLICATE')}
          aria-label={t('PROFILE_DUPLICATE')}
        >
          <FiCopy aria-hidden="true" />
        </ButtonLink>
        <ButtonLink
          variation="icon-transparent"
          to={ROUTES.profile + '/' + profile.url + '/edit'}
          title={t('PROFILE_EDIT')}
          aria-label={t('PROFILE_EDIT')}
        >
          <FiEdit3 aria-hidden="true" />
        </ButtonLink>
        <Button
          variation="icon-transparent"
          className="profile-list-entry__delete"
          type="button"
          disabled={isDeleting}
          title={t('PROFILE_DELETE')}
          aria-label={t('PROFILE_DELETE')}
          onClick={() => onDelete(profile)}
        >
          <FiTrash2 aria-hidden="true" />
        </Button>
      </div>
    </article>
  )
}
