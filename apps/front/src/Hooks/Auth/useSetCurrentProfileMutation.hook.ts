import type { UseSetCurrentProfileMutationResult } from './useSetCurrentProfileMutation.types'
import type { AuthSession } from '@nexus/common'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getCurrentAuthSession, setCurrentProfile } from '@/Services/Auth'
import { queryKeys } from '@/Services/Query/queryKeys'

export function useSetCurrentProfileMutation(): UseSetCurrentProfileMutationResult {
  const queryClient = useQueryClient()

  return useMutation<void, unknown, string>({
    mutationFn: async (profileId) => {
      const user = await setCurrentProfile(profileId)
      const refreshedSession = await getCurrentAuthSession()

      if (
        !refreshedSession ||
        refreshedSession.user.id !== user.id ||
        refreshedSession.user.currentProfile !== profileId ||
        refreshedSession.currentProfile?.id !== profileId
      ) {
        throw new Error('CURRENT_PROFILE_UPDATE_FAILED')
      }

      queryClient.setQueryData<AuthSession | null>(
        queryKeys.auth.session,
        refreshedSession
      )
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['profiles', 'owned'] }),
        queryClient.invalidateQueries({ queryKey: ['community-forum-page'] }),
        queryClient.invalidateQueries({
          queryKey: ['community-forum-topic-page']
        })
      ])
    }
  })
}
