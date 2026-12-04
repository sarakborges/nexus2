import { useSignInPage } from './useSignInPage'

import { Link } from 'react-router'

import { AuthCredentialsFields } from '@/Components/Organisms/AuthCredentialsFields'
import { AuthFormPanel } from '@/Components/Organisms/AuthFormPanel'
import { AuthPageLayout } from '@/Components/Templates/AuthPageLayout'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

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
        <AuthCredentialsFields
          email={email}
          password={password}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          passwordAutoComplete="current-password"
        />
      </AuthFormPanel>
    </AuthPageLayout>
  )
}
