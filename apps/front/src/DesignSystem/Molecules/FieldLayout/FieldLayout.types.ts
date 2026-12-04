import type { PropsWithChildren, ReactNode } from 'react'

export type FieldLayoutProps = PropsWithChildren<{
  id: string
  label: string
  labelAccessory?: ReactNode
  className: string
  description?: string
  descriptionClassName?: string
}>
