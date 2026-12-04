const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const styles = fs.readFileSync(
  path.resolve(
    __dirname,
    '../src/Components/Molecules/ProfileListEntry/ProfileListEntry.style.scss'
  ),
  'utf8'
)

test('profile statistics stay in one column with each count beside its label', () => {
  const statistics = styles.match(
    /&__statistics\s*\{([^}]+)\}/
  )?.[1]
  const statistic = styles.match(
    /&__stat\s*\{([^}]+)\}/
  )?.[1]

  assert.ok(statistics)
  assert.ok(statistic)
  assert.match(statistics, /grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  assert.match(statistic, /display:\s*flex/)
  assert.match(statistic, /align-items:\s*center/)
  assert.doesNotMatch(statistic, /grid-template-columns/)
})
