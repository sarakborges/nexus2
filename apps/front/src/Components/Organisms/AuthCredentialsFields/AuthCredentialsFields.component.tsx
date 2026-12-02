import type { AuthCredentialsFieldsProps } from './AuthCredentialsFields.types'

import { FormField } from '@/DesignSystem/Molecules/FormField'
import { useTranslations } from '@/Hooks/Language'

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

  return (
    <>
      <FormField
        id="email"
        label={t('AUTH_EMAIL_LABEL')}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        required
      />
      <FormField
        id="password"
        label={t('AUTH_PASSWORD_LABEL')}
        type="password"
        autoComplete={passwordAutoComplete}
        value={password}
        onChange={(event) => onPasswordChange(event.target.value)}
        minLength={passwordMinLength}
        required
      />
      {passwordConfirmation && (
        <FormField
          id="password-confirmation"
          label={t('AUTH_CONFIRM_PASSWORD_LABEL')}
          type="password"
          autoComplete={passwordAutoComplete}
          value={passwordConfirmation.value}
          onChange={(event) => passwordConfirmation.onChange(event.target.value)}
          minLength={passwordMinLength}
          required
        />
      )}
    </>
  )
}
