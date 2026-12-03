import type { UseAuthSessionResult } from './useAuthSession.types'
import type { AuthSession } from '@nexus/common'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import { getCurrentAuthSessionWithRefreshFallback } from '@/Services/Auth'
import { queryKeys } from '@/Services/Query/queryKeys'

export function useAuthSession(): UseAuthSessionResult {
  const queryClient = useQueryClient()

  return useQuery<AuthSession | null, Error>({
    queryKey: queryKeys.auth.session,
    queryFn: () =>
      getCurrentAuthSessionWithRefreshFallback(
        queryClient.getQueryData<AuthSession | null>(queryKeys.auth.session) ??
          null
      ),
    retry: false,
    staleTime: (query) => {
      const expiresAt = query.state.data?.accessTokenExpiresAt
      return typeof expiresAt === 'number'
        ? Math.max(0, expiresAt - Date.now())
        : 0
    },
    refetchInterval: (query) => {
      const expiresAt = query.state.data?.accessTokenExpiresAt
      if (typeof expiresAt !== 'number') return false

      const remaining = expiresAt - Date.now()
      return remaining > 0 ? remaining : 30_000
    },
    refetchIntervalInBackground: true
  })
}
