import { RouteLoadingState } from './RouteLoadingState.component'
import { RouteSessionErrorState } from './RouteSessionErrorState.component'

import { Navigate, Outlet } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { useAuthSession } from '@/Hooks/Auth'

export function AuthenticatedRoute() {
  const authQuery = useAuthSession()
  const session = authQuery.data ?? null
  const hasValidAccessToken = Boolean(
    session && session.accessTokenExpiresAt > Date.now()
  )
  const isInitialized = authQuery.isFetched
  const initializationError =
    authQuery.isError && (!hasValidAccessToken || authQuery.isStale)

  if (!isInitialized || (authQuery.isFetching && authQuery.isStale)) {
    return <RouteLoadingState />
  }

  if (initializationError) {
    return <RouteSessionErrorState onRetry={() => void authQuery.refetch()} />
  }

  return hasValidAccessToken ? <Outlet /> : <Navigate to={ROUTES.signIn} replace />
}
