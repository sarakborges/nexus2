import { Link } from 'react-router'

import { ROUTES } from '@/Constants/routes'

import type { Profile } from '@nexus/common'

export type CommunityForumAuthorNameProps = {
  author: Pick<Profile, 'url' | 'name'> | undefined
  unknownAuthorLabel: string
}

export function CommunityForumAuthorName({
  author,
  unknownAuthorLabel
}: CommunityForumAuthorNameProps) {
  return author
    ? <Link to={ROUTES.profile + '/' + author.url}>{author.name}</Link>
    : <>{unknownAuthorLabel}</>
}
