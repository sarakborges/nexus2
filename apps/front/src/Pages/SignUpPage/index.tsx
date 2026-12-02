import { Link } from 'react-router'

import { AuthFormPanel } from '@/Components/Organisms/AuthFormPanel'
import { AuthPageLayout } from '@/Components/Templates/AuthPageLayout'
import { ROUTES } from '@/Constants/routes'
import { FormField } from '@/DesignSystem/Molecules/FormField'
import { useTranslations } from '@/Hooks/Language'
import { useSignUpPage } from './useSignUpPage'

export function SignUpPage() {
  const { t } = useTranslations()
  const {
    email,
    setEmail,
    password,
    setPassword,
    passwordConfirmation,
    setPasswordConfirmation,
    errorMessage,
    isSubmitting,
    handleSubmit
  } = useSignUpPage()

  return (
    <AuthPageLayout>
      <AuthFormPanel
        title={t('AUTH_SIGN_UP_TITLE')}
        description={t('AUTH_SIGN_UP_DESCRIPTION')}
        titleId="sign-up-title"
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        submitLabel={t('AUTH_SIGN_UP_ACTION')}
        submittingLabel={t('AUTH_SUBMITTING')}
        footer={
          <>
            {t('AUTH_HAS_ACCOUNT')}{' '}
            <Link to={ROUTES.signIn}>{t('AUTH_SIGN_IN_LINK')}</Link>
          </>
        }
      >
        <FormField
          id="email"
          label={t('AUTH_EMAIL_LABEL')}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <FormField
          id="password"
          label={t('AUTH_PASSWORD_LABEL')}
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          required
        />
        <FormField
          id="password-confirmation"
          label={t('AUTH_CONFIRM_PASSWORD_LABEL')}
          type="password"
          autoComplete="new-password"
          value={passwordConfirmation}
          onChange={(event) => setPasswordConfirmation(event.target.value)}
          minLength={8}
          required
        />
      </AuthFormPanel>
    </AuthPageLayout>
  )
}
