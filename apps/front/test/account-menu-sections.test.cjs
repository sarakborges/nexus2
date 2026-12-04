const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')
const component = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  ),
  'utf8'
)
const styles = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Organisms/AccountMenu/AccountMenu.style.scss'
  ),
  'utf8'
)

test('account menu separates current profile, other profiles, and account actions', () => {
  assert.ok(component.includes("t('ACCOUNT_MENU_CURRENT_PROFILE')"))
  assert.ok(component.includes("t('ACCOUNT_MENU_OTHER_PROFILES')"))
  assert.ok(component.includes("t('ACCOUNT_MENU_ACCOUNT_ACTIONS')"))

  const profileCategory = component.slice(
    component.indexOf('account-menu__category--profile'),
    component.indexOf('account-menu__category--account')
  )
  const otherProfilesCategory = component.slice(
    component.indexOf('account-menu__category--account'),
    component.indexOf('account-menu__category--danger')
  )
  const accountCategory = component.slice(
    component.indexOf('account-menu__category--danger')
  )

  assert.ok(profileCategory.includes("key: 'create-community'"))
  assert.ok(profileCategory.includes("key: 'profile-settings'"))
  assert.ok(!profileCategory.includes("key: 'edit-profile'"))
  assert.ok(profileCategory.includes('account-menu__profile-identity-row'))
  assert.ok(profileCategory.includes('account-menu__edit-profile'))
  assert.ok(otherProfilesCategory.includes("key: 'my-profiles'"))
  assert.ok(otherProfilesCategory.includes("key: 'create-profile'"))
  assert.ok(accountCategory.includes("key: 'display-settings'"))
  assert.ok(accountCategory.includes("key: 'delete-account'"))
  assert.ok(accountCategory.includes("key: 'sign-out'"))
})

test('edit profile is a pencil link beside the profile identity', () => {
  const identityRow = component.slice(
    component.indexOf('account-menu__profile-identity-row'),
    component.indexOf('account-menu__profile-actions')
  )

  assert.ok(identityRow.includes('ButtonLink'))
  assert.ok(identityRow.includes('FiEdit3'))
  assert.ok(identityRow.includes("t('PROFILE_EDIT')"))
  assert.ok(identityRow.includes('to={ROUTES.profile'))
})

test('account menu uses compact link-like rows without avatar clipping', () => {
  assert.match(styles, /min-height:\s*26px/)
  assert.match(styles, /padding:\s*2px 0/)
  assert.match(styles, /border:\s*0/)
  assert.match(styles, /background:\s*transparent/)
  assert.match(styles, /\.account-menu__profile-identity-row\s*\{[\s\S]*?justify-content:\s*space-between/)
  assert.match(styles, /\.account-menu__edit-profile\s*\{[\s\S]*?flex:\s*0 0 28px/)
  const avatarStyles = styles.slice(
    styles.indexOf('.account-menu__profile-avatar {'),
    styles.indexOf('.account-menu__profile-details {')
  )
  assert.ok(avatarStyles.length > 0)
  assert.doesNotMatch(avatarStyles, /overflow\s*:\s*hidden/)
})

test('account menu category headings retain a consistent line-height', () => {
  assert.match(styles, /\.account-menu__category-title,[\s\S]*?min-height:\s*18px/)
  assert.match(styles, /line-height:\s*18px/)
})
