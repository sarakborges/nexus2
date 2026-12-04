import type { AvatarUploadFieldProps } from './AvatarUploadField.types'
import { useAvatarUpload } from './useAvatarUpload'
import { FiEdit3, FiImage, FiPlus, FiX } from 'react-icons/fi'

import { useRef } from 'react'

import { Button, Input } from '@/DesignSystem'
import { Label } from '@/DesignSystem/Atoms/Label'

import './AvatarUploadField.style.scss'

export function AvatarUploadField({
  label,
  value,
  fallbackName,
  purpose,
  onChange,
  targetId,
  actorProfileId,
  selectLabel,
  changeLabel,
  removeLabel,
  uploadingLabel,
  errorLabel,
  emptyLabel
}: AvatarUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const { busy, error, handleInputChange, handleRemove } = useAvatarUpload({
    purpose,
    onChange,
    targetId,
    actorProfileId,
    errorLabel
  })

  return (
    <div className="avatar-upload-field" aria-busy={busy}>
      <Label>{label}</Label>
      <div className="avatar-upload-field__preview">
        {value ? (
          <img src={value} alt="" />
        ) : (
          <span
            className="avatar-upload-field__fallback"
            aria-hidden="true"
            title={emptyLabel}
          >
            {fallbackName.trim().charAt(0).toUpperCase() || <FiImage />}
          </span>
        )}
      </div>
        <div className="avatar-upload-field__actions">
          <Button
            variation="icon-transparent"
            type="button"
            disabled={busy}
            title={busy ? uploadingLabel : value ? changeLabel : selectLabel}
            aria-label={busy ? uploadingLabel : value ? changeLabel : selectLabel}
            onClick={() => inputRef.current?.click()}
          >
            {value ? <FiEdit3 aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
          </Button>
          {value && (
            <Button
              variation="icon-transparent"
              type="button"
              disabled={busy}
              title={busy ? uploadingLabel : removeLabel}
              aria-label={busy ? uploadingLabel : removeLabel}
              onClick={() => void handleRemove()}
            >
              <FiX aria-hidden="true" />
            </Button>
          )}
        </div>
      <Input
        ref={inputRef}
        hidden
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        aria-label={label}
        onChange={handleInputChange}
      />
      {error && (
        <p className="avatar-upload-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
