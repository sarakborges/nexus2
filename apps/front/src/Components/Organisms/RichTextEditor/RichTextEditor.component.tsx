import type { RichTextEditorProps } from './RichTextEditor.types'
import { useRichTextEditor } from './useRichTextEditor'
import Editor from 'react-simple-wysiwyg'
import { FiCode, FiEye } from 'react-icons/fi'

import { HtmlSourceEditor } from '@/Components/Organisms/HtmlSourceEditor'
import { RichTextToolbar } from '@/Components/Organisms/RichTextToolbar'
import { Button } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './RichTextEditor.style.scss'

export function RichTextEditor({
  id,
  value,
  onChange,
  imageButtonLabel,
  imageUploadErrorLabel,
  onUploadImage,
  maxHtmlLength,
  placeholder
}: RichTextEditorProps) {
  const {
    isImageUploading,
    isHtmlMode,
    setImageUploading,
    openHtmlMode,
    closeHtmlMode,
    handleChange,
    handleHtmlModeMouseDown
  } = useRichTextEditor({ onChange })
  const { t } = useTranslations()

  return (
    <div className="rich-text-editor" data-editor-id={id}>
      {isHtmlMode ? (
        <div className="rich-text-editor__html-mode rich-text-editor__surface">
          <header className="rich-text-editor__html-toolbar">
            <span>
              <strong>{t('RICH_TEXT_HTML')}</strong>
              <small>{t('RICH_TEXT_SOURCE_EDITOR')}</small>
            </span>
            <Button
              className="rich-text-editor__mode-button"
              type="button"
              variation="icon-transparent"
              title={t('RICH_TEXT_VISUAL_EDITOR')}
              aria-label={t('RICH_TEXT_VISUAL_EDITOR')}
              onClick={closeHtmlMode}
            >
              <FiEye aria-hidden="true" />
            </Button>
          </header>
          <HtmlSourceEditor
            id={id}
            ariaLabel={t('RICH_TEXT_SOURCE_EDITOR')}
            value={value}
            onChange={handleChange}
            disabled={isImageUploading}
          />
        </div>
      ) : (
        <fieldset
          className="rich-text-editor__fieldset"
          disabled={isImageUploading}
        >
          <Editor
            id={id}
            role="textbox"
            aria-multiline="true"
            aria-labelledby={id + '-label'}
            value={value}
            onChange={(event) => handleChange(event.target.value)}
            placeholder={placeholder}
            containerProps={{
              className: 'rich-text-editor__container rich-text-editor__surface'
            }}
          >
            <RichTextToolbar
              imageButtonLabel={imageButtonLabel}
              imageUploadErrorLabel={imageUploadErrorLabel}
              onUploadImage={onUploadImage}
              onUploadingChange={setImageUploading}
              onOpenHtmlMode={openHtmlMode}
              onHtmlModeMouseDown={handleHtmlModeMouseDown}
            />
          </Editor>
        </fieldset>
      )}
      {maxHtmlLength !== undefined && (
        <p
          className={
            'rich-text-editor__counter ' +
            (value.length > maxHtmlLength ? 'is-over-limit' : '')
          }
          aria-live="polite"
        >
          <span>
            {t('RICH_TEXT_HTML_CHARACTER_COUNT', {
              count: value.length.toLocaleString(),
              max: maxHtmlLength.toLocaleString()
            })}
          </span>
          {value.length > maxHtmlLength && (
            <strong>{t('RICH_TEXT_HTML_CHARACTER_LIMIT')}</strong>
          )}
        </p>
      )}
    </div>
  )
}
