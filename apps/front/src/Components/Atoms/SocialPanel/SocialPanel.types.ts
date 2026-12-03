import type { HTMLAttributes } from 'react'

export type SocialPanelDensity = 'default' | 'compact'

export type SocialPanelProps = HTMLAttributes<HTMLElement> & {
  density?: SocialPanelDensity
}
