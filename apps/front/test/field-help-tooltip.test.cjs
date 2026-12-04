const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('profile URL help uses the accessible design system tooltip beside its label', () => {
  const details = readSource(
    'Components/Organisms/EntityDetailsFields/EntityDetailsFields.component.tsx'
  )
  const tooltip = readSource(
    'DesignSystem/Atoms/Tooltip/Tooltip.component.tsx'
  )
  const styles = readSource(
    'DesignSystem/Atoms/Tooltip/Tooltip.style.scss'
  )
  const atomExports = readSource('DesignSystem/Atoms/index.ts')

  assert.match(details, /labelAccessory=[\\s\\S]*?<Tooltip/)
  assert.match(details, /content=\\{t\\(config\\.urlHelp\\)\\}/)
  assert.match(details, /<FiHelpCircle aria-hidden="true" \/>/)
  assert.match(tooltip, /aria-describedby=\\{tooltipId\\}/)
  assert.match(tooltip, /role="tooltip"/)
  assert.match(tooltip, /<button/)
  assert.doesNotMatch(tooltip, /from ['"]@\\/DesignSystem['"]/)
  assert.match(styles, /width: 28px/)
  assert.match(styles, /height: 28px/)
  assert.match(styles, /padding: 0/)
  assert.match(styles, /background: transparent/)
  assert.match(styles, /&:hover &__bubble/)
  assert.match(styles, /&:focus-within &__bubble/)
  assert.match(atomExports, /export \\{ Tooltip \\} from '.\\/Tooltip'/)
})
