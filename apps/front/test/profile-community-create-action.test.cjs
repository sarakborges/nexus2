const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('community creation is only linked from an owned profile community list', () => {
  const account = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  )
  const communities = readSource(
    'Pages/ProfileCommunitiesPage/ProfileCommunitiesPage.component.tsx'
  )

  assert.doesNotMatch(
    account,
    /create-community|ROUTES\.createCommunity|COMMUNITIES_CREATE/
  )

  const ownerActionStart = communities.indexOf('{isOwner && (')
  const ownerActionEnd = communities.indexOf('\n            )}', ownerActionStart)
  const ownerAction = communities.slice(ownerActionStart, ownerActionEnd)

  assert.notEqual(ownerActionStart, -1)
  assert.notEqual(ownerActionEnd, -1)
  assert.ok(ownerAction.includes('<ButtonLink'))
  assert.ok(ownerAction.includes('to={ROUTES.createCommunity}'))
  assert.ok(ownerAction.includes('state={{ ownerProfileId: profile.id }}'))
  assert.ok(ownerAction.includes('COMMUNITIES_CREATE'))
})
