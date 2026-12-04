const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('profile address help uses an accessible hover and focus tooltip beside the label', () => {
  const details = readSource(
    'Components/Organisms/EntityDetailsFields/EntityDetailsFields.component.tsx'
  )
  const tooltip = readSource(
    'Components/Molecules/HelpTooltip/HelpTooltip.component.tsx'
  )
  const styles = readSource(
    'Components/Molecules/HelpTooltip/HelpTooltip.style.scss'
  )

  assert.match(details, /labelAccessory=[\s\S]*?<HelpTooltip/)
  assert.match(details, /content=\{t\(config\.urlHelp\)\}/)
  assert.match(tooltip, /aria-describedby=\{tooltipId\}/)
  assert.match(tooltip, /role="tooltip"/)
  assert.match(styles, /&:hover &__bubble/)
  assert.match(styles, /&:focus-within &__bubble/)
  assert.doesNotMatch(details, /description=\{t\(config\.urlHelp\)\}/)
})
