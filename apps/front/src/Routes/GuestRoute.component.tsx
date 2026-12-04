import { RouteLoadingState } from './RouteLoadingState.component'
import { RouteSessionErrorState } from './RouteSessionErrorState.component'

import { Navigate, Outlet } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { useAuthSession } from '@/Hooks/Auth'

export function GuestRoute() {
  const authQuery = useAuthSession()
  const session = authQuery.data ?? null
  const hasAuthenticatedSession = Boolean(session)
  const isInitialized = authQuery.isFetched
  const initializationError = authQuery.isError && !hasAuthenticatedSession

  if (!isInitialized && !hasAuthenticatedSession) {
    return <RouteLoadingState />
  }

  if (initializationError) {
    return <RouteSessionErrorState onRetry={() => void authQuery.refetch()} />
  }

  if (session) {
    return (
      <Navigate
        to={
          session.user.profiles.length > 0 ? ROUTES.home : ROUTES.gettingStarted
        }
        replace
      />
    )
  }

  return <Outlet />
}
