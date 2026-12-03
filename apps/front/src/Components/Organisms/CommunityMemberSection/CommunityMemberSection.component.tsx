import type { CommunityMemberSectionProps } from './CommunityMemberSection.types'

import { CommunityMemberList } from '@/Components/Molecules/CommunityMemberList'
import { Pagination } from '@/Components/Molecules/Pagination'
import { RequestState } from '@/Components/Molecules/RequestState'

export function CommunityMemberSection({
  className,
  title,
  description,
  pageQuery,
  members,
  totalItems,
  page,
  pageSize,
  onPageChange,
  emptyMessage,
  showPagination,
  beforeList,
  relationships,
  communityId,
  actorProfileId,
  actorRole,
  isStaff
}: CommunityMemberSectionProps) {
  const classNames = ['account-card', className].filter(Boolean).join(' ')

  return (
    <section className={classNames}>
      <header className="account-card__header">
        <div>
          <h1 className="account-card__title">{title}</h1>
          <p className="account-card__description">{description}</p>
        </div>
      </header>
      {beforeList}
      <RequestState
        isLoading={pageQuery.isLoading}
        isFetching={pageQuery.isFetching}
        isError={pageQuery.isError}
        isEmpty={pageQuery.isSuccess && totalItems === 0}
        emptyMessage={emptyMessage}
        onRetry={() => void pageQuery.refetch()}
      >
        <CommunityMemberList
          members={members}
          relationships={relationships}
          communityId={communityId}
          actorProfileId={actorProfileId}
          actorRole={actorRole}
          isStaff={isStaff}
        />
      </RequestState>
      {showPagination && (
        <Pagination
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={onPageChange}
        />
      )}
    </section>
  )
}
