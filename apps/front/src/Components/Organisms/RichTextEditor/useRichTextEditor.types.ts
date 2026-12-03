import type { RichTextEditorProps } from './RichTextEditor.types'

import type { MouseEvent } from 'react'

export type UseRichTextEditorOptions = Pick<RichTextEditorProps, 'onChange'>

export type UseRichTextEditorController = {
  isImageUploading: boolean
  isHtmlMode: boolean
  setImageUploading: (isUploading: boolean) => void
  openHtmlMode: () => void
  closeHtmlMode: () => void
  handleChange: (value: string) => void
  handleHtmlModeMouseDown: (event: MouseEvent<HTMLButtonElement>) => void
}
