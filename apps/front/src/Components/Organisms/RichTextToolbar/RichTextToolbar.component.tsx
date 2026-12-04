import type { RichTextToolbarProps } from './RichTextToolbar.types'
import { Toolbar } from 'react-simple-wysiwyg'
import { FiCode } from 'react-icons/fi'

import { RichTextLinkButton } from '@/Components/Atoms/RichTextLinkButton'
import { ToolbarCommandButton } from '@/Components/Atoms/ToolbarCommandButton'
import { InsertImageButton } from '@/Components/Molecules/InsertImageButton'
import { RichTextFormatSelect } from '@/Components/Molecules/RichTextFormatSelect'
import { Button } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

import './RichTextToolbar.style.scss'

const CSS_GENERIC_FONT_FAMILIES = [
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'ui-rounded',
  'emoji',
  'math',
  'fangsong'
] as const

export function RichTextToolbar({
  imageButtonLabel,
  imageUploadErrorLabel,
  onUploadImage,
  onUploadingChange,
  onOpenHtmlMode,
  onHtmlModeMouseDown
}: RichTextToolbarProps) {
  const { t } = useTranslations()
  return (
    <Toolbar>
      <ToolbarCommandButton title={t('RICH_TEXT_UNDO')} command="undo">
        ↶
      </ToolbarCommandButton>
      <ToolbarCommandButton title={t('RICH_TEXT_REDO')} command="redo">
        ↷
      </ToolbarCommandButton>
      <span className="rsw-separator" />
      <ToolbarCommandButton title={t('RICH_TEXT_BOLD')} command="bold">
        <strong>B</strong>
      </ToolbarCommandButton>
      <ToolbarCommandButton title={t('RICH_TEXT_ITALIC')} command="italic">
        <em>I</em>
      </ToolbarCommandButton>
      <ToolbarCommandButton
        title={t('RICH_TEXT_UNDERLINE')}
        command="underline"
      >
        <u>U</u>
      </ToolbarCommandButton>
      <ToolbarCommandButton
        title={t('RICH_TEXT_STRIKETHROUGH')}
        command="strikeThrough"
      >
        <s>S</s>
      </ToolbarCommandButton>
      <span className="rsw-separator" />
      <RichTextFormatSelect
        command="fontName"
        label={t('RICH_TEXT_FONT_FAMILY')}
        options={CSS_GENERIC_FONT_FAMILIES.map((family) => ({
          value: family,
          label: family
        }))}
      />
      <RichTextFormatSelect
        command="fontSize"
        label={t('RICH_TEXT_FONT_SIZE')}
        options={[
          { value: '1', label: '10 px' },
          { value: '2', label: '12 px' },
          { value: '3', label: '14 px' },
          { value: '4', label: '16 px' },
          { value: '5', label: '18 px' },
          { value: '6', label: '24 px' },
          { value: '7', label: '32 px' }
        ]}
      />
      <RichTextLinkButton
        label={t('RICH_TEXT_LINK')}
        promptLabel={t('RICH_TEXT_LINK_PROMPT')}
      />
      <span className="rsw-separator" />
      <ToolbarCommandButton
        title={t('RICH_TEXT_BULLET_LIST')}
        command="insertUnorderedList"
      >
        <span aria-hidden="true">•</span>
      </ToolbarCommandButton>
      <ToolbarCommandButton
        title={t('RICH_TEXT_NUMBERED_LIST')}
        command="insertOrderedList"
      >
        <span aria-hidden="true">1.</span>
      </ToolbarCommandButton>
      <span className="rsw-separator" />
      <InsertImageButton
        label={imageButtonLabel}
        uploadErrorLabel={imageUploadErrorLabel}
        onUploadImage={onUploadImage}
        onUploadingChange={onUploadingChange}
      />
      <ToolbarCommandButton
        title={t('RICH_TEXT_CLEAR_FORMATTING')}
        command="removeFormat"
      >
        <span aria-hidden="true">T×</span>
      </ToolbarCommandButton>
      <Button
        variation="icon-transparent"
        className="rsw-btn rich-text-editor__toolbar-button rich-text-editor__mode-button"
        type="button"
        title={t('RICH_TEXT_EDIT_HTML')}
        aria-label={t('RICH_TEXT_EDIT_HTML')}
        onMouseDown={onHtmlModeMouseDown}
        onClick={onOpenHtmlMode}
      >
        <FiCode aria-hidden="true" />
      </Button>
    </Toolbar>
  )
}
