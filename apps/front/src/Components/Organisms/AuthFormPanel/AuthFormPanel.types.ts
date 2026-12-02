import type { FormEventHandler, ReactNode } from 'react'

export type AuthFormPanelProps = {
  title: string
  description: string
  titleId: string
  errorMessage?: string | null
  isSubmitting: boolean
  onSubmit: FormEventHandler<HTMLFormElement>
  submitLabel: string
  submittingLabel: string
  footer: ReactNode
  children: ReactNode
}
