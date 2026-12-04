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
  const moleculeExports = readSource('Components/Molecules/index.ts')

  assert.ok(details.includes('labelAccessory={'))
  assert.ok(details.includes('<Tooltip'))
  assert.ok(details.includes('content={t(config.urlHelp)}'))
  assert.ok(details.includes('<FiHelpCircle aria-hidden="true" />'))
  assert.ok(tooltip.includes('aria-describedby={tooltipId}'))
  assert.ok(tooltip.includes('role="tooltip"'))
  assert.ok(tooltip.includes('<button'))
  assert.ok(!tooltip.includes('@/DesignSystem'))
  assert.ok(styles.includes('width: 28px'))
  assert.ok(styles.includes('height: 28px'))
  assert.ok(styles.includes('padding: 0'))
  assert.ok(styles.includes('background: transparent'))
  assert.ok(styles.includes('&:hover &__bubble'))
  assert.ok(styles.includes('&:focus-within &__bubble'))
  assert.ok(atomExports.includes("export { Tooltip } from './Tooltip'"))
  assert.ok(!moleculeExports.includes('HelpTooltip'))
})
