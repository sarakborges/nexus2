import type { MouseEventHandler, ReactNode } from 'react'

export type IdentityAvatarLinkProps = {
  to: string
  name: string
  picture: string
  className?: string
  avatarClassName: string
  ariaLabel?: string | null
  title?: string | null
  onClick?: MouseEventHandler<HTMLAnchorElement>
  children?: ReactNode
}
