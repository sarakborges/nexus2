import type { UseHomePageResult } from './useHomePage.types'

import { useAuthSession } from '@/Hooks/Auth'

export function useHomePage(): UseHomePageResult {
  const homeQuery = useAuthSession()

  return { homeQuery }
}
