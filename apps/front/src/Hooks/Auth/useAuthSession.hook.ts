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
    staleTime: Infinity
  })
}
