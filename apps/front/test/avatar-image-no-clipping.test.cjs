const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

function blockBetween(source, start, end) {
  const startIndex = source.indexOf(start)
  assert.notEqual(startIndex, -1, start)
  const endIndex = source.indexOf(end, startIndex + start.length)
  assert.notEqual(endIndex, -1, end)
  return source.slice(startIndex, endIndex)
}

test('shared avatar components preserve image proportions without clipping', () => {
  const identityAvatar = readSource(
    'Components/Atoms/IdentityAvatar/IdentityAvatar.style.scss'
  )
  const identityGrid = readSource(
    'Components/Organisms/IdentityAvatarGrid/IdentityAvatarGrid.style.scss'
  )
  const uploadPreview = readSource(
    'Components/Molecules/AvatarUploadField/AvatarUploadField.style.scss'
  )
  const accountMenu = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.style.scss'
  )
  const profileList = readSource(
    'Components/Molecules/ProfileListEntry/ProfileListEntry.style.scss'
  )
  const searchResults = readSource(
    'Components/Molecules/SearchResultItem/SearchResultItem.style.scss'
  )
  const profileSidebar = readSource(
    'Components/Organisms/SocialSidebar/SocialSidebar.style.scss'
  )

  const avatarBlocks = [
    identityAvatar,
    blockBetween(identityGrid, '&__avatar {', '\n  }\n}'),
    blockBetween(uploadPreview, '&__preview {', '\n  &__fallback'),
    blockBetween(accountMenu, '.account-menu__profile-avatar {', '\n.account-menu__profile-details'),
    blockBetween(profileList, '&__avatar {', '\n  &__identity'),
    blockBetween(searchResults, '&__avatar {', '\n  &__copy'),
    blockBetween(profileSidebar, '&__picture {', '\n  &__name')
  ]

  for (const avatarBlock of avatarBlocks) {
    assert.doesNotMatch(avatarBlock, /overflow\s*:\s*hidden/)
  }

  assert.ok(identityAvatar.includes('object-fit: contain'))
  assert.ok(identityGrid.includes('object-fit: contain'))
  assert.ok(uploadPreview.includes('object-fit: contain'))
  assert.ok(profileList.includes('object-fit: contain'))
  assert.ok(searchResults.includes('object-fit: contain'))
  assert.ok(profileSidebar.includes('object-fit: contain'))
})

test('avatar upload preview no longer crops tall or wide images', () => {
  const styles = readSource(
    'Components/Molecules/AvatarUploadField/AvatarUploadField.style.scss'
  )

  assert.match(styles, /max-width: 88px/)
  assert.match(styles, /max-height: 176px/)
  assert.match(styles, /object-fit: contain/)
  assert.doesNotMatch(styles, /object-fit: cover/)
})
