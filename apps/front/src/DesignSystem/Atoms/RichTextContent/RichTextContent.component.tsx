import type { RichTextContentProps } from './RichTextContent.types'

import './RichTextContent.style.scss'

export function RichTextContent({
  html,
  className,
  ...props
}: RichTextContentProps) {
  const classNames = ['rich-text-content', className].filter(Boolean).join(' ')

  return (
    <div
      {...props}
      className={classNames}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
