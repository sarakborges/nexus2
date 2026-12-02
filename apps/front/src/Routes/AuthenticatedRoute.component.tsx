import { Navigate, Outlet } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { useAuthSession } from '@/Hooks/Auth'

import { RouteLoadingState } from './RouteLoadingState.component'
import { RouteSessionErrorState } from './RouteSessionErrorState.component'

export function AuthenticatedRoute() {
  const authQuery = useAuthSession()
  const session = authQuery.data ?? null
  const isInitialized = authQuery.isFetched
  const initializationError = authQuery.isError && !authQuery.data

  if (!isInitialized) return <RouteLoadingState />

  if (initializationError) {
    return <RouteSessionErrorState onRetry={() => void authQuery.refetch()} />
  }

  return session ? <Outlet /> : <Navigate to={ROUTES.signIn} replace />
}
