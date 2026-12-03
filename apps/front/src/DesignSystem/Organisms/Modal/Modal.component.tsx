import type { ModalProps } from './Modal.types'
import { useModalDialog } from './useModalDialog'
import { FiX } from 'react-icons/fi'

import { Button } from '@/DesignSystem/Atoms/Button'
import { Text } from '@/DesignSystem/Atoms/Text'

import './Modal.style.scss'

export function Modal({
  open,
  title,
  children,
  onClose,
  closeOnBackdrop = true,
  className,
  closeLabel = 'Close'
}: ModalProps) {
  const { dialogRef, titleId, handleCancel, handleBackdropClick } =
    useModalDialog({
      open,
      onClose,
      closeOnBackdrop
    })
  const classNames = ['modal', className].filter(Boolean).join(' ')

  return (
    <dialog
      ref={dialogRef}
      className={classNames}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="modal__content">
        <header className="modal__header">
          <Text as="h2" id={titleId} className="modal__title">
            {title}
          </Text>
          <Button
            className="modal__close"
            variation="icon"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <FiX aria-hidden="true" />
          </Button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
