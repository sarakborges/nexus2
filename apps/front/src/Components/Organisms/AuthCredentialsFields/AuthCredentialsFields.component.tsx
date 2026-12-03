import type { AuthCredentialsFieldsProps } from './AuthCredentialsFields.types'

import { FormField } from '@/DesignSystem/Molecules/FormField'
import { useTranslations } from '@/Hooks/Language'

type CredentialField = {
  id: string
  label: string
  type: 'email' | 'password'
  autoComplete: string
  value: string
  onChange: (value: string) => void
  minLength?: number
}

export function AuthCredentialsFields({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  passwordAutoComplete,
  passwordMinLength,
  passwordConfirmation
}: AuthCredentialsFieldsProps) {
  const { t } = useTranslations()

  const fields: CredentialField[] = [
    {
      id: 'email',
      label: t('AUTH_EMAIL_LABEL'),
      type: 'email',
      autoComplete: 'email',
      value: email,
      onChange: onEmailChange
    },
    {
      id: 'password',
      label: t('AUTH_PASSWORD_LABEL'),
      type: 'password',
      autoComplete: passwordAutoComplete,
      value: password,
      onChange: onPasswordChange,
      minLength: passwordMinLength
    },
    ...(passwordConfirmation
      ? [
          {
            id: 'password-confirmation',
            label: t('AUTH_CONFIRM_PASSWORD_LABEL'),
            type: 'password' as const,
            autoComplete: passwordAutoComplete,
            value: passwordConfirmation.value,
            onChange: passwordConfirmation.onChange,
            minLength: passwordMinLength
          }
        ]
      : [])
  ]

  return (
    <>
      {fields.map((field) => (
        <FormField
          key={field.id}
          id={field.id}
          label={field.label}
          type={field.type}
          autoComplete={field.autoComplete}
          value={field.value}
          onChange={(event) => field.onChange(event.target.value)}
          minLength={field.minLength}
          required
        />
      ))}
    </>
  )
}
