import type { CommunityMemberEntryProps } from './CommunityMemberEntry.types'

import { AccountDirectoryEntry } from '@/Components/Molecules/AccountDirectoryEntry'
import { Badge } from '@/DesignSystem'
import { ROUTES } from '@/Constants/routes'
import { CommunityMemberActions } from '@/Components/Molecules/CommunityMemberActions'
import { useTranslations } from '@/Hooks/Language'

export function CommunityMemberEntry({
  profile,
  relationships,
  communityId,
  actorProfileId,
  actorRole,
  isStaff
}: CommunityMemberEntryProps) {
  const { t } = useTranslations()
  const roleKey =
    profile.role === 'owner'
      ? 'COMMUNITY_ROLE_OWNER'
      : profile.role === 'moderator'
        ? 'COMMUNITY_ROLE_MODERATOR'
        : profile.role === 'connection'
          ? 'COMMUNITY_ROLE_MEMBER'
          : null
  const relationship =
    relationships.find(
      record =>
        record.profiles[0] === profile.id &&
        record.profiles[1] === communityId
    ) ?? null

  return (
    <AccountDirectoryEntry
      className="account-card__profile-entry"
      to={ROUTES.profile + '/' + profile.url}
      name={profile.name}
      picture={profile.picture}
      secondary={'@' + profile.url}
      identityClassName="account-card__profile-entry-identity"
      avatarClassName="account-card__profile-entry-avatar"
      copyClassName="account-card__profile-entry-copy"
      nameClassName="account-card__link"
      secondaryClassName="account-card__profile-entry-secondary"
      identityContent={roleKey && <Badge>{t(roleKey)}</Badge>}
      actions={
        isStaff && actorProfileId && profile.role !== 'owner' ? (
          <CommunityMemberActions
            memberProfileId={profile.id}
            communityId={communityId}
            actorProfileId={actorProfileId}
            actorRole={actorRole as 'owner' | 'moderator'}
            relationship={relationship}
          />
        ) : null
      }
    />
  )
}
