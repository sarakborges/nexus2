import type { ReactNode } from 'react'

import { EntityFormPageLayout } from '../EntityFormPageLayout'
import { RequestState } from '@/Components/Molecules/RequestState'
import { useTranslations } from '@/Hooks/Language'

import type { EntityEditPageLayoutProps } from './EntityEditPageLayout.types'

export function EntityEditPageLayout({
  title,
  description,
  titleId,
  hasValidRequest,
  isLoading,
  isError,
  onRetry,
  isEntityAvailable,
  isTypeChecking,
  isTypeCompatible,
  isFormReady,
  notFound,
  children
}: EntityEditPageLayoutProps) {
  const { t } = useTranslations()

  if (!hasValidRequest) return notFound
  if (!isLoading && !isError && !isEntityAvailable) return notFound

  let content: ReactNode
  let showHeader = false

  if (isLoading) {
    content = <RequestState isLoading />
  } else if (isError) {
    content = <RequestState isError onRetry={onRetry} />
  } else if (isTypeChecking) {
    content = <RequestState isLoading />
  } else if (!isTypeCompatible) {
    content = (
      <p className="profile-type-notice" role="alert">
        {t('PROFILE_TYPE_MISMATCH_NOTICE')}
      </p>
    )
  } else if (!isFormReady) {
    content = <RequestState isLoading />
  } else {
    showHeader = true
    content = children
  }

  return (
    <EntityFormPageLayout
      {...(showHeader ? { title, description, titleId } : {})}
    >
      {content}
    </EntityFormPageLayout>
  )
}
