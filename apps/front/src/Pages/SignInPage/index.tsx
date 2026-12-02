import { Link } from 'react-router'

import { AuthFormPanel } from '@/Components/Organisms/AuthFormPanel'
import { AuthPageLayout } from '@/Components/Templates/AuthPageLayout'
import { ROUTES } from '@/Constants/routes'
import { FormField } from '@/DesignSystem/Molecules/FormField'
import { useTranslations } from '@/Hooks/Language'
import { useSignInPage } from './useSignInPage'

export function SignInPage() {
  const { t } = useTranslations()
  const {
    email,
    setEmail,
    password,
    setPassword,
    errorMessage,
    isSubmitting,
    handleSubmit
  } = useSignInPage()

  return (
    <AuthPageLayout>
      <AuthFormPanel
        title={t('AUTH_SIGN_IN_TITLE')}
        description={t('AUTH_SIGN_IN_DESCRIPTION')}
        titleId="sign-in-title"
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        submitLabel={t('AUTH_SIGN_IN_ACTION')}
        submittingLabel={t('AUTH_SUBMITTING')}
        footer={
          <>
            {t('AUTH_NO_ACCOUNT')}{' '}
            <Link to={ROUTES.signUp}>{t('AUTH_SIGN_UP_LINK')}</Link>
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
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </AuthFormPanel>
    </AuthPageLayout>
  )
}
