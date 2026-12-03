import type { ButtonVariation } from '../Button/Button.types'

import type { LinkProps } from 'react-router'

export type ButtonLinkProps = LinkProps & {
  variation?: ButtonVariation
  disabled?: boolean
  fullWidth?: boolean
  mobileFullWidth?: boolean
}
