const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('active profiles are excluded from other profiles and can be activated there', () => {
  const page = readSource('Pages/MyProfilesPage/MyProfilesPage.component.tsx')
  const hook = readSource('Pages/MyProfilesPage/useMyProfilesPage.ts')
  const entry = readSource(
    'Components/Molecules/ProfileListEntry/ProfileListEntry.component.tsx'
  )

  assert.match(page, /const activeProfileId = currentProfile\?\.id \?\? currentProfileId/)
  assert.match(
    page,
    /profiles\.filter\(\s*\(profile\)\s*=>\s*profile\.id\s*!==\s*activeProfileId\s*\)/
  )
  assert.match(
    hook,
    /profilesQuery\.data\?\.currentProfile\s*\?\?\s*profiles\.find\(\(profile\)\s*=>\s*profile\.id\s*===\s*currentProfileId\)/
  )
  assert.match(page, /onSetCurrent=\{\(\) => setCurrentProfile\(profile\.id\)\}/)
  assert.match(entry, /\{onSetCurrent && \(/)
  assert.match(entry, /disabled=\{isSettingCurrent \|\| isDeleting\}/)
})

test('active profile session changes only after the refreshed server session is validated', () => {
  const mutation = readSource(
    'Hooks/Auth/useSetCurrentProfileMutation.hook.ts'
  )
  const setProfileRequest = mutation.indexOf('await setCurrentProfile(profileId)')
  const sessionRequest = mutation.indexOf('await getCurrentAuthSession()')
  const sessionValidation = mutation.indexOf(
    'refreshedSession.user.currentProfile !== profileId'
  )
  const sessionCacheWrite = mutation.indexOf(
    'queryClient.setQueryData<AuthSession | null>'
  )

  assert.ok(setProfileRequest >= 0)
  assert.ok(sessionRequest > setProfileRequest)
  assert.ok(sessionValidation > sessionRequest)
  assert.ok(sessionCacheWrite > sessionValidation)
  assert.doesNotMatch(mutation, /refreshedSession === undefined/)
  assert.doesNotMatch(mutation, /queryClient\.setQueryData\(queryKeys\.auth\.session, null\)/)
})
