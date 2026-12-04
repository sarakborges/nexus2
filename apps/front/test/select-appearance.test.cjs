const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const styles = fs.readFileSync(
  path.resolve(__dirname, '../src/DesignSystem/Atoms/Select/Select.style.scss'),
  'utf8'
)

test('select controls retain the shared form-control background and one root selector', () => {
  assert.equal(styles.split('.select {').length - 1, 1)
  assert.ok(styles.includes('@include formControl.base'))
  assert.ok(!styles.includes('background-color: var(--color-surface)'))
  assert.ok(styles.includes('background-color: var(--color-neutral-weak)'))
})

test('select options have fallback formatting and custom picker states', () => {
  assert.ok(styles.includes('padding: var(--nexus-space-2) var(--nexus-space-3)'))
  assert.ok(styles.includes('font-size: 14px'))
  assert.ok(styles.includes('.select option:hover'))
  assert.ok(styles.includes('.select option:focus-visible'))
  assert.ok(styles.includes('.select option:checked'))
  assert.ok(styles.includes('.select option::checkmark'))
  assert.match(styles, /option::checkmark[\\s\\S]*?visibility:\\s*hidden/)
  assert.match(styles, /option:checked::checkmark[\\s\\S]*?visibility:\\s*visible/)
  assert.match(styles, /option::checkmark[\\s\\S]*?width:\\s*16px[\\s\\S]*?flex:\\s*0 0 16px/)
  assert.ok(styles.includes('appearance: base-select'))
})
