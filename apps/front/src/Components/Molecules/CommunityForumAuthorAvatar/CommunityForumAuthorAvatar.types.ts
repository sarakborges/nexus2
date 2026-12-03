import type { Profile } from '@nexus/common'

export type CommunityForumAuthorAvatarProps = {
  author: Pick<Profile, 'url' | 'name' | 'picture'> | undefined
  avatarClassName: string
  linkClassName?: string
}
