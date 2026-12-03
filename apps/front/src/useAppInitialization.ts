import type { UseAppInitializationResult } from './useAppInitialization.types'

import { useLayoutEffect } from 'react'

import { useAuthSession } from '@/Hooks/Auth'
import { useTranslations } from '@/Hooks/Language'
import { useThemePreference } from '@/Hooks/Theme'

export function useAppInitialization(): UseAppInitializationResult {
  const { language } = useTranslations()
  const authQuery = useAuthSession()

  useThemePreference()

  useLayoutEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const session = authQuery.data
  const hasValidAccessToken = Boolean(
    session && session.accessTokenExpiresAt > Date.now()
  )

  return {
    hasAuthenticatedSession: authQuery.isFetched && hasValidAccessToken,
    hasProfiles:
      authQuery.isFetched &&
      hasValidAccessToken &&
      (session?.user.profiles.length ?? 0) > 0,
    shouldInitializeAuth: authQuery.isFetched
  }
}
