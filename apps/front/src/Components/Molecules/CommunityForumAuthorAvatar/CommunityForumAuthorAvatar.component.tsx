import { IdentityAvatar } from '@/Components/Atoms/IdentityAvatar'
import { IdentityAvatarLink } from '@/Components/Molecules/IdentityAvatarLink'
import { ROUTES } from '@/Constants/routes'
import type { CommunityForumAuthorAvatarProps } from './CommunityForumAuthorAvatar.types'

export function CommunityForumAuthorAvatar({
  author,
  avatarClassName,
  linkClassName
}: CommunityForumAuthorAvatarProps) {
  if (!author) {
    return (
      <IdentityAvatar
        className={avatarClassName}
        name="?"
        picture=""
      />
    )
  }

  return (
    <IdentityAvatarLink
      className={linkClassName}
      to={ROUTES.profile + '/' + author.url}
      name={author.name}
      picture={author.picture}
      avatarClassName={avatarClassName}
    />
  )
}
