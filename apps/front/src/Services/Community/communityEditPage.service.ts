import { api } from '../Http/api'
import type { CommunityEditPageData } from '@nexus/common'

export async function getCommunityEditPage(
  url: string
): Promise<CommunityEditPageData> {
  const { data } = await api.get<CommunityEditPageData>(
    `/communities/by-url/${encodeURIComponent(url)}/edit/page`
  )
  return data
}
