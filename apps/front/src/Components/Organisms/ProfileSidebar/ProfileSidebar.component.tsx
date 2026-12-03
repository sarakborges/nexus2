import type { ProfileSidebarProps } from './ProfileSidebar.types'
import { FiGlobe, FiHome, FiMessageCircle, FiUserCheck } from 'react-icons/fi'

import { RelationshipActions } from '@/Components/Molecules/RelationshipActions'
import { SocialSidebar } from '@/Components/Organisms/SocialSidebar'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

export function ProfileSidebar({
  profile,
  active,
  showRelationshipActions = false,
  relationship
}: ProfileSidebarProps) {
  const { t } = useTranslations()

  return (
    <SocialSidebar
      href={ROUTES.profile + '/' + profile.url}
      imageLabel={t('PROFILE_PICTURE_ALT', { name: profile.name })}
      name={profile.name}
      picture={profile.picture}
      pictureVariant="profile"
      metadata={'@' + profile.url}
      relationshipActions={
        showRelationshipActions ? (
          <RelationshipActions
            targetId={profile.id}
            relationship={relationship}
          />
        ) : null
      }
      navigationLabel={t('PROFILE_TITLE')}
      navigationItems={[
        {
          href: ROUTES.profile + '/' + profile.url,
          label: t('HOME_TITLE'),
          Icon: FiHome,
          isActive: active === 'home' || active === 'profile'
        },
        {
          href: ROUTES.profile + '/' + profile.url + '/messages',
          label: t('PROFILE_MESSAGES_LINK'),
          Icon: FiMessageCircle,
          isActive: active === 'messages'
        },
        {
          href: ROUTES.profile + '/' + profile.url + '/friends',
          label: t('PROFILE_FRIENDS_LINK'),
          Icon: FiUserCheck,
          isActive: active === 'friends'
        },
        {
          href: ROUTES.profile + '/' + profile.url + '/communities',
          label: t('PROFILE_COMMUNITIES_LINK'),
          Icon: FiGlobe,
          isActive: active === 'communities'
        }
      ]}}
    />
  )
}
