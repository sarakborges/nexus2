import type { CommunityForumEntryProps } from './CommunityForumEntry.types'

import { CommunityForumAuthorAvatar } from '@/Components/Molecules/CommunityForumAuthorAvatar'
import { CommunityForumAuthorName } from '@/Components/Molecules/CommunityForumAuthorName'
import { RichTextContent } from '@/DesignSystem'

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
            <CommunityForumAuthorName
              author={author}
              unknownAuthorLabel={unknownAuthorLabel}
            />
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
