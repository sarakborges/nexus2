import type { ReactNode } from 'react'

import { AccountIdentityLink } from '@/Components/Molecules/AccountIdentityLink'

export type AccountDirectoryEntryProps = {
  className: string
  to: string
  name: string
  picture: string | null
  secondary?: string
  identityClassName: string
  avatarClassName: string
  copyClassName: string
  nameClassName: string
  secondaryClassName: string
  identityContent?: ReactNode
  actions?: ReactNode
}

export function AccountDirectoryEntry({
  className,
  to,
  name,
  picture,
  secondary,
  identityClassName,
  avatarClassName,
  copyClassName,
  nameClassName,
  secondaryClassName,
  identityContent,
  actions
}: AccountDirectoryEntryProps) {
  return (
    <article className={className}>
      <AccountIdentityLink
        to={to}
        name={name}
        picture={picture}
        secondary={secondary}
        className={identityClassName}
        avatarClassName={avatarClassName}
        copyClassName={copyClassName}
        nameClassName={nameClassName}
        secondaryClassName={secondaryClassName}
        title={name}
        ariaLabel={name}
      >
        {identityContent}
      </AccountIdentityLink>
      {actions}
    </article>
  )
}
