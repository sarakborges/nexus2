import type { ReactNode } from 'react'

export type RequestStateProps = {
  isLoading?: boolean
  loadingMessage?: string
  isFetching?: boolean
  isError?: boolean
  isEmpty?: boolean
  emptyMessage?: string
  emptyAction?: ReactNode
  errorMessage?: string
  retryLabel?: string
  onRetry?: () => void
  children?: ReactNode
}
