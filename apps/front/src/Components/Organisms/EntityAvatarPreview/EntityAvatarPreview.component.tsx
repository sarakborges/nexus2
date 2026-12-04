import type { EntityAvatarPreviewProps } from './EntityAvatarPreview.types'

import { Link } from 'react-router'

import { RequestState } from '@/Components/Molecules/RequestState'
import { SocialPreviewPanel } from '@/Components/Molecules/SocialPreviewPanel'
import { IdentityAvatarGrid } from '@/Components/Organisms/IdentityAvatarGrid'

export function EntityAvatarPreview({
  title,
  totalItems,
  allHref,
  allLabel,
  isLoading,
  isFetching,
  isError,
  isEmpty,
  emptyMessage,
  onRetry,
  entries
}: EntityAvatarPreviewProps) {
  return (
    <SocialPreviewPanel
      title={title}
      count={totalItems ?? '—'}
      headerActions={
        allHref && allLabel ? (
          <Link className="social-preview-panel__all" to={allHref}>
            {allLabel}
          </Link>
        ) : null
      }
    >
      <RequestState
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        isEmpty={isEmpty}
        emptyMessage={emptyMessage}
        onRetry={onRetry}
      >
        <IdentityAvatarGrid entries={entries} />
      </RequestState>
    </SocialPreviewPanel>
  )
}
