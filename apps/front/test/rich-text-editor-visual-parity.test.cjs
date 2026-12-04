const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('visual and HTML editor modes share the same surface and focus border', () => {
  const editor = readSource(
    'Components/Organisms/RichTextEditor/RichTextEditor.component.tsx'
  )
  const styles = readSource(
    'Components/Organisms/RichTextEditor/RichTextEditor.style.scss'
  )

  assert.ok(editor.includes('rich-text-editor__html-mode rich-text-editor__surface'))
  assert.ok(editor.includes('rich-text-editor__container rich-text-editor__surface'))
  assert.ok(styles.includes('.rich-text-editor__surface'))
  assert.ok(styles.includes('&:focus-within'))
  assert.ok(styles.includes('border-color: var(--color-primary-strong)'))
  assert.ok(styles.includes('outline: 2px solid var(--color-primary-strong)'))
})

test('both editor mode switches use matching icon-only controls', () => {
  const editor = readSource(
    'Components/Organisms/RichTextEditor/RichTextEditor.component.tsx'
  )
  const toolbar = readSource(
    'Components/Organisms/RichTextToolbar/RichTextToolbar.component.tsx'
  )
  const styles = readSource(
    'Components/Organisms/RichTextEditor/RichTextEditor.style.scss'
  )

  assert.ok(editor.includes('variation="icon-transparent"'))
  assert.ok(editor.includes('<FiEye aria-hidden="true" />'))
  assert.ok(toolbar.includes('variation="icon-transparent"'))
  assert.ok(toolbar.includes('<FiCode aria-hidden="true" />'))
  assert.ok(styles.includes('.rich-text-editor__mode-button'))
  assert.ok(styles.includes('width: 32px'))
  assert.ok(styles.includes('height: 32px'))
  assert.ok(styles.includes('padding: 0'))
})

test('visual and HTML editor toolbars use the same height and surface color', () => {
  const visualToolbar = readSource(
    'Components/Organisms/RichTextToolbar/RichTextToolbar.style.scss'
  )
  const htmlToolbar = readSource(
    'Components/Organisms/HtmlSourceEditor/HtmlSourceEditor.style.scss'
  )
  const editorStyles = readSource(
    'Components/Organisms/RichTextEditor/RichTextEditor.style.scss'
  )

  assert.ok(visualToolbar.includes('height: 48px'))
  assert.ok(visualToolbar.includes('min-height: 48px'))
  assert.ok(htmlToolbar.includes('height: 48px'))
  assert.ok(htmlToolbar.includes('min-height: 48px'))
  assert.ok(
    visualToolbar.includes(
      'background: var(--color-control-background, var(--color-neutral-weak))'
    )
  )
  assert.ok(
    htmlToolbar.includes(
      'background: var(--color-control-background, var(--color-neutral-weak))'
    )
  )
  assert.ok(editorStyles.includes('min-height: 180px'))
  assert.ok(htmlToolbar.includes('min-height: 180px'))
})
