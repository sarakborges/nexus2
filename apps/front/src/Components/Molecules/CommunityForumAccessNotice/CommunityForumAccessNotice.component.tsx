import type { CommunityForumAccessNoticeProps } from './CommunityForumAccessNotice.types'

import { Link } from 'react-router'

export function CommunityForumAccessNotice({
  message,
  signInHref,
  signInLabel,
  action
}: CommunityForumAccessNoticeProps) {
  return (
    <div className="community-forum__join">
      <p className="account-card__description">{message}</p>
      {signInHref && signInLabel && <Link to={signInHref}>{signInLabel}</Link>}
      {action}
    </div>
  )
}
