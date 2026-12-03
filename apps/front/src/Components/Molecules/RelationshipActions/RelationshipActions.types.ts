import type { CommunityRelationship, Relationship } from '@nexus/common'

import type { TranslationKey } from '@/Types/Translation.type'

export type RelationshipActionsProps = {
  targetId: string
  targetKind?: 'profile' | 'community'
  relationship?: Relationship | CommunityRelationship | null
  className?: string
  buttonClassName?: string
}

export type RelationshipAction = {
  label: TranslationKey
  variation: 'primary' | 'secondary' | 'cancel'
  run: () => void
}
