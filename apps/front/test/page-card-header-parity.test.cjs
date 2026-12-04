const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('page headers are outside the content cards on search, profile list and onboarding', () => {
  const search = readSource(
    'Components/Organisms/SearchResultsPanel/SearchResultsPanel.component.tsx'
  )
  const profiles = readSource('Pages/MyProfilesPage/MyProfilesPage.component.tsx')
  const onboarding = readSource(
    'Pages/GettingStartedPage/GettingStartedPage.component.tsx'
  )

  assert.ok(
    search.indexOf('<header className="search-results-panel__header">') <
      search.indexOf('<div className="search-results-panel__content">')
  )
  assert.ok(
    profiles.indexOf('<header className="account-card__header">') <
      profiles.indexOf('<div className="my-profiles-page">')
  )
  assert.doesNotMatch(profiles, /<AccountCard/)
  assert.ok(
    onboarding.indexOf('<header className="account-card__header">') <
      onboarding.indexOf('<AccountCard>')
  )
})
