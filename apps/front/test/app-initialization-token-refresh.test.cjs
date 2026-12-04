const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const source = fs.readFileSync(
  path.resolve(__dirname, '../src/useAppInitialization.ts'),
  'utf8'
)

test('background access token renewal does not unmount authenticated navigation', () => {
  assert.match(
    source,
    /const hasAuthenticatedSession = authQuery\.isFetched && Boolean\(session\)/
  )
  assert.doesNotMatch(source, /authQuery\.isStale/)
  assert.match(source, /hasProfiles:[\s\S]*?hasAuthenticatedSession/)
})
