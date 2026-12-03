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
