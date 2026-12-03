export type IdentityAvatarSize = 'small' | 'navigation'

export type IdentityAvatarProps = {
  name: string
  picture: string
  className?: string
  imageClassName?: string
  size?: IdentityAvatarSize
}
