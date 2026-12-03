import type { CommunityMemberDirectoryProps } from './CommunityMemberDirectory.types'

import { ProfileTypeNotice } from '@/Components/Atoms/ProfileTypeNotice'
import { CommunityMemberSection } from '@/Components/Organisms/CommunityMemberSection'
import { Tabs } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './CommunityMemberDirectory.style.scss'

export function CommunityMemberDirectory({
  pageQuery,
  typeCompatibility,
  tabs,
  visibleTab,
  onSelectTab,
  members,
  totalMembers,
  page,
  pageSize,
  onPageChange,
  relationships,
  communityId,
  actorProfileId,
  actorRole,
  isStaff
}: CommunityMemberDirectoryProps) {
  const { t } = useTranslations()

  return (
    <CommunityMemberSection
      title={t('COMMUNITY_MEMBERS_TITLE')}
      description={t('COMMUNITY_MEMBERS_DESCRIPTION')}
      pageQuery={pageQuery}
      members={members}
      totalItems={totalMembers}
      page={page}
      pageSize={pageSize}
      onPageChange={onPageChange}
      emptyMessage={t(
        visibleTab === 'all'
          ? 'COMMUNITY_MEMBERS_EMPTY'
          : visibleTab === 'staff'
            ? 'COMMUNITY_STAFF_EMPTY'
            : 'COMMUNITY_BANNED_EMPTY'
      )}
      showPagination={totalMembers > 0}
      beforeList={
        <>
          <ProfileTypeNotice
            isVisible={
              !typeCompatibility.isChecking && !typeCompatibility.isCompatible
            }
            message={t('PROFILE_TYPE_MISMATCH_NOTICE')}
          />
          <Tabs
            className="community-member-directory__tabs"
            ariaLabel={t('COMMUNITY_MEMBERS_TITLE')}
            value={visibleTab}
            onChange={(value) => onSelectTab(value as typeof visibleTab)}
            options={tabs.map((tab) => ({ value: tab.id, label: tab.label }))}
          />
        </>
      }
      relationships={relationships}
      communityId={communityId}
      actorProfileId={actorProfileId}
      actorRole={actorRole}
      isStaff={isStaff}
    />
  )
}
