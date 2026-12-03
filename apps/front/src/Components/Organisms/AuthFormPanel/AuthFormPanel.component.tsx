import type { AuthFormPanelProps } from './AuthFormPanel.types'

import { FormErrorMessage } from '@/Components/Atoms/FormErrorMessage'
import { Button } from '@/DesignSystem/Atoms/Button'

import './AuthFormPanel.style.scss'

export function AuthFormPanel({
  title,
  description,
  titleId,
  errorMessage,
  isSubmitting,
  onSubmit,
  submitLabel,
  submittingLabel,
  footer,
  children
}: AuthFormPanelProps) {
  return (
    <section className="auth-form-panel" aria-labelledby={titleId}>
      <header className="auth-form-panel__header">
        <h1 className="auth-form-panel__title" id={titleId}>
          {title}
        </h1>
        <p className="auth-form-panel__description">{description}</p>
      </header>
      <form className="auth-form-panel__form" onSubmit={onSubmit}>
        {children}
        {errorMessage && <FormErrorMessage>{errorMessage}</FormErrorMessage>}
        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? submittingLabel : submitLabel}
        </Button>
      </form>
      <p className="auth-form-panel__footer">{footer}</p>
    </section>
  )
}
