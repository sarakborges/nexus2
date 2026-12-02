import type { PropsWithChildren, ReactNode } from 'react'

export type SocialAboutPanelProps = PropsWithChildren<{
  title: string
  actions?: ReactNode
  notice?: ReactNode
}>
