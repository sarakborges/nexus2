import type { AccountIdentityLinkProps } from './AccountIdentityLink.types'

import { IdentityAvatarLink } from '@/Components/Molecules/IdentityAvatarLink'

export function AccountIdentityLink({
  to,
  name,
  picture,
  className,
  avatarClassName,
  copyClassName,
  nameClassName,
  secondary,
  secondaryClassName,
  children,
  trailing,
  title,
  ariaLabel,
  onClick
}: AccountIdentityLinkProps) {
  return (
    <IdentityAvatarLink
      className={className}
      to={to}
      name={name}
      picture={picture}
      avatarClassName={avatarClassName}
      ariaLabel={ariaLabel ?? null}
      title={title ?? null}
      onClick={onClick}
    >
      <span className={copyClassName}>
        <span className={nameClassName}>{name}</span>
        {secondary !== undefined && (
          <span className={secondaryClassName}>{secondary}</span>
        )}
        {children}
      </span>
      {trailing}
    </IdentityAvatarLink>
  )
}
