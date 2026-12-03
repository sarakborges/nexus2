import type { IdentityAvatarLinkProps } from './IdentityAvatarLink.types'

import { Link } from 'react-router'

import { IdentityAvatar } from '@/Components/Atoms/IdentityAvatar'

export function IdentityAvatarLink({
  to,
  name,
  picture,
  className,
  avatarClassName,
  ariaLabel,
  title,
  onClick,
  children
}: IdentityAvatarLinkProps) {
  return (
    <Link
      className={className}
      to={to}
      aria-label={ariaLabel === null ? undefined : (ariaLabel ?? name)}
      title={title === null ? undefined : (title ?? name)}
      onClick={onClick}
    >
      <IdentityAvatar
        className={avatarClassName}
        name={name}
        picture={picture}
      />
      {children}
    </Link>
  )
}
