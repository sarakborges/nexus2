import type { InputHTMLAttributes, ReactNode } from 'react'

export type FormFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id'
> & {
  id: string
  label: string
  labelAccessory?: ReactNode
  description?: string
}
