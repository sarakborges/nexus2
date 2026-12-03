import type { UseToastViewportResult } from './useToastViewport.types'

import { useToastStore } from '@/Stores/Toast.store'

export function useToastViewport(): UseToastViewportResult {
  const items = useToastStore((state) => state.items)
  const dismissToast = useToastStore((state) => state.dismissToast)

  return { items, dismissToast }
}
