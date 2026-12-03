import type {
  UpdateCommunityMutationVariables,
  UseUpdateCommunityMutationResult
} from './useUpdateCommunityMutation.types'
import type { Community } from '@nexus/common'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateCommunity } from '@/Services/Community'
import { queryKeys } from '@/Services/Query/queryKeys'

export function useUpdateCommunityMutation(): UseUpdateCommunityMutationResult {
  const queryClient = useQueryClient()

  return useMutation<Community, unknown, UpdateCommunityMutationVariables>({
    mutationFn: ({ communityId, input }) => updateCommunity(communityId, input),
    onSuccess: async (updated) => {
      queryClient.setQueryData(
        queryKeys.communities.byUrl(updated.url),
        updated
      )
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['communities'] }),
        queryClient.invalidateQueries({ queryKey: ['communities-page'] }),
        queryClient.invalidateQueries({ queryKey: ['home'] }),
        queryClient.invalidateQueries({ queryKey: ['profile-page'] }),
        queryClient.invalidateQueries({ queryKey: ['community-forum-page'] }),
        queryClient.invalidateQueries({
          queryKey: ['community-forum-topic-page']
        }),
        queryClient.invalidateQueries({ queryKey: ['community-members-page'] }),
        queryClient.invalidateQueries({ queryKey: ['community-page'] }),
        queryClient.invalidateQueries({
          queryKey: ['community-forum-composer-page']
        }),
        queryClient.invalidateQueries({ queryKey: ['community-edit-page'] }),
        queryClient.invalidateQueries({ queryKey: ['profile-directory-page'] })
      ])
    }
  })
}
