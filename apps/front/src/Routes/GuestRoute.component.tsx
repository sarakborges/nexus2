import { Navigate, Outlet } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import { useAuthSession } from '@/Hooks/Auth'

import { RouteLoadingState } from './RouteLoadingState.component'
import { RouteSessionErrorState } from './RouteSessionErrorState.component'

export function GuestRoute() {
  const authQuery = useAuthSession()
  const session = authQuery.data ?? null
  const isInitialized = authQuery.isFetched
  const initializationError = authQuery.isError && !authQuery.data

  if (!isInitialized) return <RouteLoadingState />

  if (initializationError) {
    return <RouteSessionErrorState onRetry={() => void authQuery.refetch()} />
  }

  if (session) {
    return (
      <Navigate
        to={
          session.user.profiles.length > 0
            ? ROUTES.home
            : ROUTES.gettingStarted
        }
        replace
      />
    )
  }

  return <Outlet />
}
