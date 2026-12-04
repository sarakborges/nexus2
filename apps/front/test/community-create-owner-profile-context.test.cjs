const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const hook = fs.readFileSync(
  path.resolve(
    __dirname,
    '../src/Pages/CreateCommunityPage/useCreateCommunityPage.ts'
  ),
  'utf8'
)

test('community creation validates the requested owner profile against the session', () => {
  assert.ok(hook.includes('useLocation, useNavigate'))
  assert.ok(hook.includes('const locationState = location.state'))
  assert.ok(
    hook.includes('session?.user.profiles.includes(locationState.ownerProfileId)')
  )
  assert.ok(
    hook.includes('requestedOwnerProfileId ?? session?.user.currentProfile ?? null')
  )
  assert.ok(hook.indexOf('requestedOwnerProfileId') < hook.indexOf('mutateAsync'))
})
