const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('notification entries reuse the same component and styles as the activity feed', () => {
  const notification = readSource(
    'Components/Molecules/NotificationActivityEntry/NotificationActivityEntry.component.tsx'
  )
  const feedEntry = readSource(
    'Components/Molecules/HomePageActivityEntry/HomePageActivityEntry.component.tsx'
  )
  const feedStyles = readSource(
    'Components/Molecules/HomePageActivityEntry/HomePageActivityEntry.style.scss'
  )

  assert.match(notification, /<HomePageActivityEntry/)
  assert.match(notification, /activity=\{activity\}/)
  assert.match(notification, /onClick=\{onClick\}/)
  assert.ok(feedEntry.includes('home-page__activity-item'))
  assert.ok(feedStyles.includes('.home-page'))
  assert.doesNotMatch(
    notification,
    /NotificationActivityEntry\.style\.scss/
  )
})
