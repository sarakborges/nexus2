import type { PropsWithChildren } from 'react'

export type FieldLayoutProps = PropsWithChildren<{
  id: string
  label: string
  className: string
  description?: string
  descriptionClassName?: string
}>
