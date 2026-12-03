import type { InsertImageButtonProps } from './InsertImageButton.types'

import type { ChangeEvent, MouseEvent } from 'react'

export type UseInsertImageButtonOptions = Pick<
  InsertImageButtonProps,
  'uploadErrorLabel' | 'onUploadImage' | 'onUploadingChange'
>

export type UseInsertImageButtonController = {
  inputRef: { current: HTMLInputElement | null }
  error: string
  isDisabled: boolean
  handleMouseDown: (event: MouseEvent<HTMLButtonElement>) => void
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => Promise<void>
}
