import type { RichTextComposerFormProps } from './RichTextComposerForm.types'

import { ComposerActions } from '@/Components/Molecules/ComposerActions'
import { RichTextComposerField } from '@/Components/Organisms/RichTextComposerField'
import { Button } from '@/DesignSystem/Atoms/Button'

export function RichTextComposerForm({
  className,
  id,
  label,
  value,
  onChange,
  onUploadImage,
  imageButtonLabel,
  imageUploadErrorLabel,
  placeholder,
  leadingContent,
  error,
  canSubmit,
  isSubmitting,
  cancelDisabled,
  cancelLabel,
  submitLabel,
  submittingLabel,
  onCancel,
  onSubmit
}: RichTextComposerFormProps) {
  return (
    <form className={className} onSubmit={onSubmit}>
      {leadingContent}
      <RichTextComposerField
        id={id}
        label={label}
        value={value}
        onChange={onChange}
        maxHtmlLength={8000}
        imageButtonLabel={imageButtonLabel}
        imageUploadErrorLabel={imageUploadErrorLabel}
        onUploadImage={onUploadImage}
        placeholder={placeholder}
      />
      {error}
      <ComposerActions>
        <Button
          type="button"
          variation="secondary"
          disabled={cancelDisabled}
          onClick={onCancel}
        >
          {cancelLabel}
        </Button>
        <Button
          type="submit"
          variation="primary"
          disabled={!canSubmit || isSubmitting}
        >
          {isSubmitting ? (submittingLabel ?? submitLabel) : submitLabel}
        </Button>
      </ComposerActions>
    </form>
  )
}
