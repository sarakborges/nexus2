import type { ModalProps } from './Modal.types'

import type { MouseEvent, SyntheticEvent } from 'react'

export type UseModalDialogOptions = Pick<
  ModalProps,
  'open' | 'onClose' | 'closeOnBackdrop'
>

export type UseModalDialogResult = {
  dialogRef: { current: HTMLDialogElement | null }
  titleId: string
  handleCancel: (event: SyntheticEvent<HTMLDialogElement>) => void
  handleBackdropClick: (event: MouseEvent<HTMLDialogElement>) => void
}
