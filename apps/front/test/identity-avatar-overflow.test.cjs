const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const styles = fs.readFileSync(
  path.resolve(
    __dirname,
    '../src/Components/Atoms/IdentityAvatar/IdentityAvatar.style.scss'
  ),
  'utf8'
)

test('identity avatars do not clip content through overflow', () => {
  const avatarStyles = styles.slice(
    styles.indexOf('.identity-avatar {'),
    styles.indexOf('&--small')
  )

  assert.ok(avatarStyles.length > 0)
  assert.doesNotMatch(avatarStyles, /overflow\s*:/)
})
