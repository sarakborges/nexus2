import type {
  RelationshipAction,
  RelationshipActionsController,
  UseRelationshipActionsOptions
} from './useRelationshipActions.types'
import { useQuery } from '@tanstack/react-query'

import { useState } from 'react'

import { useAuthSessionState } from '@/Hooks/Auth'
import { useCommunityRelationshipMutation } from '@/Hooks/CommunityRelationship'
import { useTranslations } from '@/Hooks/Language'
import { useRelationshipMutation } from '@/Hooks/Relationship'
import { getCommunityRelationships } from '@/Services/CommunityRelationship'
import { queryKeys } from '@/Services/Query/queryKeys'
import { getRelationships } from '@/Services/Relationship'
import { useToastStore } from '@/Stores/Toast.store'

export function useRelationshipActions({
  targetId,
  targetKind = 'profile',
  relationship: providedRelationship
}: UseRelationshipActionsOptions): RelationshipActionsController {
  const { t } = useTranslations()
  const session = useAuthSessionState((state) => state.session)
  const sourceId = session?.user.currentProfile ?? null
  const showToast = useToastStore((state) => state.showToast)
  const isCommunity = targetKind === 'community'
  const hasProvidedRelationship = providedRelationship !== undefined
  // The active profile may interact with every other profile owned by the
  // account. Only the active profile itself is excluded as a target.
  const canQuery = Boolean(session && sourceId)
  const canInteract = Boolean(sourceId && sourceId !== targetId)

  const relationshipsQuery = useQuery({
    queryKey: isCommunity
      ? queryKeys.communityRelationships(targetId, session?.user.id ?? null)
      : queryKeys.relationships.byProfile(sourceId ?? ''),
    queryFn: () => {
      if (!sourceId) throw new Error('SOURCE_PROFILE_REQUIRED')

      return isCommunity
        ? getCommunityRelationships(targetId)
        : getRelationships(sourceId)
    },
    enabled: canQuery && !hasProvidedRelationship
  })

  const relationship = hasProvidedRelationship
    ? (providedRelationship ?? null)
    : isCommunity
      ? (relationshipsQuery.data?.find(
          (item) =>
            item.profiles[0] === sourceId && item.profiles[1] === targetId
        ) ?? null)
      : (relationshipsQuery.data?.find(
          (item) =>
            item.profiles.includes(sourceId ?? '') &&
            item.profiles.includes(targetId)
        ) ?? null)

  const [lastAction, setLastAction] = useState<RelationshipAction | null>(null)
  const relationshipMutation = useRelationshipMutation()
  const communityRelationshipMutation = useCommunityRelationshipMutation()
  const isMutationPending = isCommunity
    ? communityRelationshipMutation.isPending
    : relationshipMutation.isPending
  const isMutationError = isCommunity
    ? communityRelationshipMutation.isError
    : relationshipMutation.isError

  const run = (action: RelationshipAction) => {
    if (!sourceId) return
    setLastAction(action)

    const toastKey =
      action.type === 'remove'
        ? isCommunity
          ? 'TOAST_COMMUNITY_LEFT'
          : 'TOAST_RELATIONSHIP_REMOVED'
        : action.type === 'requested'
          ? isCommunity
            ? 'TOAST_COMMUNITY_JOINED'
            : 'TOAST_RELATIONSHIP_REQUESTED'
          : action.type === 'blocked'
            ? 'TOAST_RELATIONSHIP_BLOCKED'
            : action.type === 'connection'
              ? isCommunity
                ? 'TOAST_COMMUNITY_ACCEPTED'
                : 'TOAST_RELATIONSHIP_CONNECTED'
              : 'TOAST_COMMUNITY_MODERATION'
    const callbacks = {
      onSuccess: () => showToast(t(toastKey)),
      onError: () => showToast(t('TOAST_ACTION_FAILED'), 'error')
    }

    if (isCommunity) {
      communityRelationshipMutation.mutate(
        {
          profileId: sourceId,
          communityId: targetId,
          actorProfileId: sourceId,
          operation:
            action.type === 'remove'
              ? { type: 'remove' }
              : { type: 'update', relationshipType: action.type }
        },
        callbacks
      )
      return
    }

    relationshipMutation.mutate(
      { sourceProfileId: sourceId, targetProfileId: targetId, action },
      callbacks
    )
  }

  const isOwnerOrModerator =
    relationship?.type === 'owner' || relationship?.type === 'moderator'
  const isBlockedByCurrent = relationship?.blockedBy === sourceId
  const isBlockedByOther =
    relationship?.type === 'blocked' &&
    relationship.blockedBy !== null &&
    !isBlockedByCurrent
  const isLegacyBlock =
    relationship?.type === 'blocked' && relationship.blockedBy === null
  const isOwnRequest = relationship?.requestedBy === sourceId
  const isIncomingRequest =
    relationship?.type === 'requested' &&
    relationship.requestedBy !== null &&
    !isOwnRequest
  const isLegacyRequest =
    relationship?.type === 'requested' && relationship.requestedBy === null

  const handleRequestOrAccept = () => {
    if (relationship?.type === 'requested') {
      if (isIncomingRequest) run({ type: 'connection' })
      else if (isOwnRequest) run({ type: 'remove' })
      return
    }
    run({ type: 'requested' })
  }

  return {
    isAuthenticated: Boolean(session),
    canInteract,
    isCommunity,
    isLoading: !hasProvidedRelationship && relationshipsQuery.isLoading,
    isFetching: !hasProvidedRelationship && relationshipsQuery.isFetching,
    isQueryError: !hasProvidedRelationship && relationshipsQuery.isError,
    isMutationPending,
    isMutationError,
    isOwnerOrModerator: Boolean(isOwnerOrModerator),
    isBlockedByOther,
    isLegacyBlock,
    isConnection: relationship?.type === 'connection',
    isBlockedByCurrent,
    isIncomingRequest,
    isOwnRequest,
    isLegacyRequest,
    canBlock: !isCommunity && relationship?.type !== 'blocked',
    run,
    handleRequestOrAccept,
    refetch: () => {
      if (!hasProvidedRelationship) void relationshipsQuery.refetch()
    },
    retryLastAction: lastAction ? () => run(lastAction) : undefined
  }
}
