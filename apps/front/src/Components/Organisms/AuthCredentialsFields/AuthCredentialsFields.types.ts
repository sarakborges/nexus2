export type AuthCredentialsFieldsProps = {
  email: string
  password: string
  onEmailChange: (email: string) => void
  onPasswordChange: (password: string) => void
  passwordAutoComplete: string
  passwordMinLength?: number
  passwordConfirmation?: {
    value: string
    onChange: (password: string) => void
  }
}
