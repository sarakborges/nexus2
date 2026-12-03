import { api } from '../Http/api'
import type { ProfileEditPageData } from '@nexus/common'

export async function getProfileEditPage(
  url: string
): Promise<ProfileEditPageData> {
  const { data } = await api.get<ProfileEditPageData>(
    `/profiles/by-url/${encodeURIComponent(url)}/edit/page`
  )
  return data
}
