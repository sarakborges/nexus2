import { api } from '../Http/api'
import type { PaginationParams, ProfileMessagesPageData } from '@nexus/common'

export async function getProfileMessagesPage(
  url: string,
  params: PaginationParams
): Promise<ProfileMessagesPageData> {
  const { data } = await api.get<ProfileMessagesPageData>(
    `/profiles/by-url/${encodeURIComponent(url)}/messages/page`,
    { params }
  )
  return data
}
