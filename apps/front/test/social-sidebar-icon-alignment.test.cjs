const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const styles = fs.readFileSync(
  path.resolve(
    __dirname,
    '../src/Components/Organisms/SocialSidebar/SocialSidebar.style.scss'
  ),
  'utf8'
)

test('social sidebar icons use a fixed flex width and height', () => {
  const iconRuleStart = styles.indexOf('    svg {')
  const iconRuleEnd = styles.indexOf('\n    }', iconRuleStart)
  const iconRule = styles.slice(iconRuleStart, iconRuleEnd)

  assert.notEqual(iconRuleStart, -1)
  assert.notEqual(iconRuleEnd, -1)
  assert.ok(iconRule.includes('display: block'))
  assert.ok(iconRule.includes('width: var(--nexus-icon-size, 20px)'))
  assert.ok(iconRule.includes('min-width: var(--nexus-icon-size, 20px)'))
  assert.ok(iconRule.includes('max-width: var(--nexus-icon-size, 20px)'))
  assert.ok(iconRule.includes('height: var(--nexus-icon-size, 20px)'))
  assert.ok(iconRule.includes('min-height: var(--nexus-icon-size, 20px)'))
  assert.ok(iconRule.includes('max-height: var(--nexus-icon-size, 20px)'))
  assert.ok(iconRule.includes('flex: 0 0 var(--nexus-icon-size, 20px)'))
})
