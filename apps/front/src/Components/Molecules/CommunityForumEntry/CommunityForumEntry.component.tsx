import { Link } from 'react-router'
import { CommunityForumAuthorAvatar } from '@/Components/Molecules/CommunityForumAuthorAvatar'
import { RichTextContent } from '@/DesignSystem'
import { ROUTES } from '@/Constants/routes'
import type { CommunityForumEntryProps } from './CommunityForumEntry.types'

import './CommunityForumEntry.style.scss'

export function CommunityForumEntry({
  author,
  content,
  createdAt,
  className,
  unknownAuthorLabel,
  children
}: CommunityForumEntryProps) {
  return (
    <article className={className}>
      <aside className="community-forum-entry__author-column">
        <CommunityForumAuthorAvatar
          author={author}
          avatarClassName="community-forum-entry__author-avatar"
          linkClassName="community-forum-entry__author-link"
        />
      </aside>
      <div className="community-forum-entry__main">
        <header className="community-forum-entry__header">
          <span>
            {author ? (
              <Link to={ROUTES.profile + '/' + author.url}>{author.name}</Link>
            ) : (
              unknownAuthorLabel
            )}
          </span>
          <time dateTime={new Date(createdAt).toISOString()}>
            {new Date(createdAt).toLocaleString()}
          </time>
        </header>
        <RichTextContent
          className="community-forum-entry__content"
          html={content}
        />
        {children}
      </div>
    </article>
  )
}
