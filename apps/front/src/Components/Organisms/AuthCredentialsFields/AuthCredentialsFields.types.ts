export type AuthCredentialsFieldsProps = {
  email: string
  password: string
  onEmailChange: (email: string) => void
  onPasswordChange: (password: string) => void
  passwordAutoComplete: 'current-password' | 'new-password'
  passwordMinLength?: number
  passwordConfirmation?: {
    value: string
    onChange: (password: string) => void
  }
}
