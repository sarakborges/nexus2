import { useSignUpPage } from './useSignUpPage'

import { Link } from 'react-router'

import { AuthCredentialsFields } from '@/Components/Organisms/AuthCredentialsFields'
import { AuthFormPanel } from '@/Components/Organisms/AuthFormPanel'
import { AuthPageLayout } from '@/Components/Templates/AuthPageLayout'
import { ROUTES } from '@/Constants/routes'
import { useTranslations } from '@/Hooks/Language'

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
        <AuthCredentialsFields
          email={email}
          password={password}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          passwordAutoComplete="new-password"
          passwordMinLength={8}
          passwordConfirmation={{
            value: passwordConfirmation,
            onChange: setPasswordConfirmation
          }}
        />
      </AuthFormPanel>
    </AuthPageLayout>
  )
}
