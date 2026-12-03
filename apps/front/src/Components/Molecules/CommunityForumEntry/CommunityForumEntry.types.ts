import type { Profile } from '@nexus/common'

import type { ReactNode } from 'react'

export type CommunityForumEntryProps = {
  author: Profile | undefined
  content: string
  createdAt: number
  className: string
  unknownAuthorLabel: string
  children?: ReactNode
}
