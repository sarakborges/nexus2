import type { CommunityForm } from './EditCommunityPage.types'
import type { CommunityEditPageData } from '@nexus/common'
import type { UseQueryResult } from '@tanstack/react-query'

import type { FormEvent } from 'react'

import type { uploadEditorImage } from '@/Services/Uploads'

export type UseEditCommunityPageResult = {
  requestedUrl: string
  communityEditPageQuery: UseQueryResult<CommunityEditPageData>
  community: CommunityEditPageData['community'] | undefined
  typeCompatibility: {
    isChecking: boolean
    isCompatible: boolean
  }
  ownerProfileId: string | null
  isAuthInitialized: boolean
  form: CommunityForm | null
  errorMessage: string
  isSubmitting: boolean
  updateForm: (patch: Partial<CommunityForm>) => void
  updateCommunityPicture: (picture: string) => void
  cancelEdit: () => void
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
  uploadEditorImage: typeof uploadEditorImage
}
