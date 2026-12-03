import type { CommunitySidebarProps } from './CommunitySidebar.types'
import { FiHome, FiMessageCircle, FiUsers } from 'react-icons/fi'

import { RelationshipActions } from '@/Components/Molecules/RelationshipActions'
import { SocialSidebar } from '@/Components/Organisms/SocialSidebar'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

export function CommunitySidebar({
  community,
  active,
  canInteract = false,
  relationship
}: CommunitySidebarProps) {
  const { t } = useTranslations()

  return (
    <SocialSidebar
      href={ROUTES.community + '/' + community.url}
      imageLabel={t('COMMUNITY_PICTURE_ALT', { name: community.name })}
      name={community.name}
      picture={community.picture}
      pictureVariant="community"
      relationshipActions={
        canInteract ? (
          <RelationshipActions
            targetId={community.id}
            targetKind="community"
            relationship={relationship}
          />
        ) : null
      }
      navigationLabel={t('COMMUNITY_CREATE_TITLE')}
      navigationItems={[
        {
          href: ROUTES.community + '/' + community.url,
          label: t('HOME_TITLE'),
          Icon: FiHome,
          isActive: active === 'about'
        },
        {
          href: ROUTES.community + '/' + community.url + '/members',
          label: t('COMMUNITY_MEMBERS_LINK'),
          Icon: FiUsers,
          isActive: active === 'members'
        },
        {
          href: ROUTES.community + '/' + community.url + '/forum',
          label: t('FORUM_TITLE'),
          Icon: FiMessageCircle,
          isActive: active === 'forum'
        }
      ]}}
    />
  )
}
