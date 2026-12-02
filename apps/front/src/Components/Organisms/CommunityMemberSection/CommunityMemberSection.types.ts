import type { CommunityMembersPageData } from '@nexus/common'
import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import type { CommunityMemberListProps } from '@/Components/Molecules/CommunityMemberList/CommunityMemberList.types'
import type { CommunityMember } from '@/Models/CommunityMember.model'

export type CommunityMemberSectionProps = Omit<CommunityMemberListProps, 'members'> & {
  className?: string
  title: string
  description: string
  pageQuery: UseQueryResult<CommunityMembersPageData>
  members: CommunityMember[]
  totalItems: number
  page: number
  pageSize: number
  onPageChange: (page: number) => void
  emptyMessage: string
  showPagination: boolean
  beforeList?: ReactNode
}
