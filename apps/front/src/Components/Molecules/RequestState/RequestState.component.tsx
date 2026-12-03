import type { RequestStateProps } from './RequestState.types'

import { Button, LoadingIndicator } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './RequestState.style.scss'

export function RequestState({
  isLoading = false,
  loadingMessage,
  isFetching = false,
  isError = false,
  isEmpty = false,
  emptyMessage,
  emptyAction,
  errorMessage,
  retryLabel,
  onRetry,
  children
}: RequestStateProps) {
  const { t } = useTranslations()
  const loadingLabel = loadingMessage ?? t('REQUEST_LOADING')
  const retryText = retryLabel ?? t('REQUEST_RETRY')

  if (isLoading) {
    return (
      <div className="request-state" role="status" aria-live="polite">
        <LoadingIndicator />
        <span>{loadingLabel}</span>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="request-state" role="alert">
        <p className="account-card__description">
          {errorMessage ?? t('REQUEST_FAILED')}
        </p>
        {onRetry && (
          <Button type="button" variation="secondary" onClick={onRetry}>
            {retryText}
          </Button>
        )}
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div className="request-state request-state--empty">
        <p className="request-state__empty-message">{emptyMessage}</p>
        {emptyAction && (
          <div className="request-state__empty-action">{emptyAction}</div>
        )}
      </div>
    )
  }

  return (
    <>
      {isFetching && (
        <div
          className="request-state request-state--inline"
          role="status"
          aria-live="polite"
        >
          <LoadingIndicator size="small" />
          <span>{t('REQUEST_LOADING')}</span>
        </div>
      )}
      {children}
    </>
  )
}
