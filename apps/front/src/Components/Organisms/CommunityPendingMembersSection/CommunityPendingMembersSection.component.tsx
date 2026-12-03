import type { CommunityPendingMembersSectionProps } from './CommunityPendingMembersSection.types'

import { CommunityMemberSection } from '@/Components/Organisms/CommunityMemberSection'
import { useTranslations } from '@/Hooks/Language'

import './CommunityPendingMembersSection.style.scss'

export function CommunityPendingMembersSection({
  pageQuery,
  pending,
  totalPending,
  page,
  pageSize,
  onPageChange,
  relationships,
  communityId,
  actorProfileId,
  actorRole,
  isStaff
}: CommunityPendingMembersSectionProps) {
  const { t } = useTranslations()

  return (
    <CommunityMemberSection
      className="community-pending-members-section"
      title={t('COMMUNITY_PENDING_REQUESTS')}
      description={t('COMMUNITY_PENDING_COUNT', { count: totalPending })}
      pageQuery={pageQuery}
      members={pending}
      totalItems={totalPending}
      page={page}
      pageSize={pageSize}
      onPageChange={onPageChange}
      emptyMessage={t('COMMUNITY_MEMBERS_PENDING_EMPTY')}
      showPagination={totalPending > pageSize}
      relationships={relationships}
      communityId={communityId}
      actorProfileId={actorProfileId}
      actorRole={actorRole}
      isStaff={isStaff}
    />
  )
}
