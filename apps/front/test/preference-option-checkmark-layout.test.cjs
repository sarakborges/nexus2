const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')
const component = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Molecules/PreferenceOption/PreferenceOption.component.tsx'
  ),
  'utf8'
)
const styles = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Molecules/PreferenceOption/PreferenceOption.style.scss'
  ),
  'utf8'
)

test('preference checkmark stays rendered and hidden until selected', () => {
  assert.match(component, /<FaCheck[\s\S]*?className="preference-option__selected-icon"/)
  assert.doesNotMatch(component, /isSelected\s*&&\s*\(\s*<FaCheck/)
  assert.match(styles, /&__selected-icon\s*\{[\s\S]*?visibility:\s*hidden/)
  assert.match(styles, /&--selected\s*&__selected-icon\s*\{[\s\S]*?visibility:\s*visible/)
})
