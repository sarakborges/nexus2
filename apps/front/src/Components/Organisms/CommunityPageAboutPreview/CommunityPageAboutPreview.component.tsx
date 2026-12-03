import type { CommunityPageAboutPreviewProps } from './CommunityPageAboutPreview.types'

import { Link } from 'react-router'

import { SocialAboutPanel } from '@/Components/Organisms/SocialAboutPanel'
import { ROUTES } from '@/Constants/routes'
import { Button, RichTextContent } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './CommunityPageAboutPreview.style.scss'

export function CommunityPageAboutPreview({
  community,
  canViewMembers,
  canEditCommunity,
  pendingRequestCount,
  onEdit
}: CommunityPageAboutPreviewProps) {
  const { t } = useTranslations()

  const pendingNotice =
    pendingRequestCount > 0 ? (
      <Link
        className="community-pending-notice"
        to={ROUTES.community + '/' + community.url + '/members'}
      >
        {t('COMMUNITY_PENDING_ABOUT_NOTICE', {
          count: pendingRequestCount
        })}
      </Link>
    ) : undefined

  return (
    <SocialAboutPanel
      title={t('COMMUNITY_ABOUT_LABEL')}
      actions={
        canEditCommunity ? (
          <Button type="button" variation="primary" onClick={onEdit}>
            {t('COMMUNITY_EDIT')}
          </Button>
        ) : undefined
      }
      notice={pendingNotice}
    >
      {!canViewMembers ? (
        <p className="social-panel__body">
          {t('COMMUNITY_PRIVATE_RESTRICTED')}
        </p>
      ) : community.about ? (
        <RichTextContent
          className="social-panel__body"
          html={community.about}
        />
      ) : (
        <p className="social-panel__body">{t('COMMUNITY_ABOUT_EMPTY')}</p>
      )}
    </SocialAboutPanel>
  )
}
