import type { ProfileMessageItemProps } from './ProfileMessageItem.types'
import { FiCornerUpLeft, FiStar, FiTrash2 } from 'react-icons/fi'

import type { ReactNode } from 'react'

import { AccountIdentityLink } from '@/Components/Molecules/AccountIdentityLink'
import { ROUTES } from '@/Constants/routes'
import { Button, RichTextContent } from '@/DesignSystem'
import type { ButtonSize, ButtonVariation } from '@/DesignSystem/Atoms/Button'
import { useTranslations } from '@/Hooks/Language'

import './ProfileMessageItem.style.scss'

type ProfileMessageActionButtonProps = {
  icon: ReactNode
  label: string
  onClick: () => void
  disabled: boolean
  size?: ButtonSize
  variation?: ButtonVariation
  ariaPressed?: boolean
}

function ProfileMessageActionButton({
  icon,
  label,
  onClick,
  disabled,
  size = 'compact',
  variation = 'transparent',
  ariaPressed
}: ProfileMessageActionButtonProps) {
  return (
    <Button
      type="button"
      variation={variation}
      size={size}
      disabled={disabled}
      aria-pressed={ariaPressed}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </Button>
  )
}

export function ProfileMessageItem({
  item,
  isActionPending,
  onDelete,
  onFavorite,
  onReply
}: ProfileMessageItemProps) {
  const { t } = useTranslations()
  const { message, sender } = item

  return (
    <article className="profile-message">
      <header className="profile-message__header">
        {sender ? (
          <AccountIdentityLink
            to={ROUTES.profile + '/' + sender.url}
            name={sender.name}
            picture={sender.picture}
            title={sender.name}
            ariaLabel={sender.name}
            className="profile-message__sender"
            avatarClassName="profile-message__avatar"
            copyClassName="profile-message__sender-copy"
            nameClassName="profile-message__sender-name"
          >
            <time
              className="profile-message__date"
              dateTime={new Date(message.createdAt).toISOString()}
            >
              {new Date(message.createdAt).toLocaleString()}
            </time>
          </AccountIdentityLink>
        ) : (
          <span>{t('PROFILE_MESSAGES_UNKNOWN_SENDER')}</span>
        )}
        {item.canFavorite && message.isFavorite && (
          <span
            className="profile-message__favorite-indicator"
            role="img"
            aria-label={t('PROFILE_MESSAGE_FAVORITED')}
            title={t('PROFILE_MESSAGE_FAVORITED')}
          >
            <FiStar aria-hidden="true" />
          </span>
        )}
        <div className="profile-message__header-actions">
          {item.canFavorite && (
            <ProfileMessageActionButton
              icon={<FiStar aria-hidden="true" />}
              size="dense"
              label={t(
                message.isFavorite
                  ? 'PROFILE_MESSAGE_UNFAVORITE'
                  : 'PROFILE_MESSAGE_FAVORITE'
              )}
              disabled={isActionPending}
              ariaPressed={Boolean(message.isFavorite)}
              onClick={() => onFavorite(item)}
            />
          )}
          {item.canDelete && (
            <ProfileMessageActionButton
              icon={<FiTrash2 aria-hidden="true" />}
              label={t('PROFILE_MESSAGE_DELETE')}
              size="dense"
              variation="danger-ghost"
              disabled={isActionPending}
              onClick={() => onDelete(item)}
            />
          )}
        </div>
      </header>
      <RichTextContent
        className="profile-message__content"
        html={message.content}
      />
      <footer className="profile-message__actions">
        {item.canReply && sender && (
          <ProfileMessageActionButton
            icon={<FiCornerUpLeft aria-hidden="true" />}
            label={t('PROFILE_MESSAGE_REPLY')}
            disabled={isActionPending}
            onClick={() => onReply(sender)}
          />
        )}
      </footer>
    </article>
  )
}
