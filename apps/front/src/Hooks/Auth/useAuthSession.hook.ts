import type { UseAuthSessionResult } from './useAuthSession.types'
import type { AuthSession } from '@nexus/common'
import { useQuery } from '@tanstack/react-query'

import { getCurrentAuthSession } from '@/Services/Auth'
import { queryKeys } from '@/Services/Query/queryKeys'

export function useAuthSession(): UseAuthSessionResult {
  return useQuery<AuthSession | null, Error>({
    queryKey: queryKeys.auth.session,
    queryFn: getCurrentAuthSession,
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
