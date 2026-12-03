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

test('profile list avatars preserve their natural aspect ratio at each breakpoint', () => {
  assert.ok(!styles.includes('aspect-ratio: 1'))
  assert.ok(styles.includes('width: max-content'))
  assert.ok(styles.includes('width: auto'))
  assert.ok(styles.includes('height: auto'))
  assert.ok(styles.includes('max-width: 76px'))
  assert.ok(styles.includes('max-height: 76px'))
  assert.ok(styles.includes('max-width: 68px'))
  assert.ok(styles.includes('max-height: 68px'))
  assert.ok(styles.includes('max-width: 56px'))
  assert.ok(styles.includes('max-height: 56px'))
})
