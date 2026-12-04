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

test('profile statistics use aligned label and count columns', () => {
  const statistics = styles.match(
    /&__statistics\s*\{([^}]+)\}/
  )?.[1]
  const statistic = styles.match(
    /&__stat\s*\{([^}]+)\}/
  )?.[1]

  assert.ok(statistics)
  assert.ok(statistic)
  assert.match(statistics, /grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  assert.match(statistic, /display:\s*grid/)
  assert.match(
    statistic,
    /grid-template-columns:\s*minmax\(0,\s*1fr\)\s+auto/
  )
  assert.match(statistic, /align-items:\s*center/)
})

test('profile statistics counts align to the end of their shared column', () => {
  const statistic = styles.match(
    /&__stat\s*\{([^}]+)\}/
  )?.[1]
  const count = styles.match(
    /dd\s*\{([^}]+)\}/
  )?.[1]

  assert.ok(statistic)
  assert.ok(count)
  assert.match(count, /font-variant-numeric:\s*tabular-nums/)
  assert.match(count, /font-weight:\s*var\(--font-weight-bold\)/)
})
