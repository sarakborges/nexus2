const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const source = fs.readFileSync(
  path.resolve(
    __dirname,
    '../src/Hooks/Community/useCreateCommunityMutation.hook.ts'
  ),
  'utf8'
)

test('community creation invalidates global search and profile directory caches', () => {
  assert.ok(
    source.includes(
      "queryClient.invalidateQueries({ queryKey: ['profile-directory-page'] })"
    )
  )
  assert.ok(
    source.includes("queryClient.invalidateQueries({ queryKey: ['search'] })")
  )
})
