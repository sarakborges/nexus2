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

test('account menu groups profile actions separately from account actions', () => {
  const profileSection = component.slice(
    component.indexOf("sections.push(["),
    component.indexOf("sections.push([", component.indexOf("sections.push([") + 1)
  )
  const accountSection = component.slice(
    component.indexOf("sections.push([", component.indexOf("sections.push([") + 1)
  )

  assert.ok(profileSection.indexOf("'edit-profile'") < profileSection.indexOf("'create-community'"))
  assert.ok(profileSection.indexOf("'create-community'") < profileSection.indexOf("'profile-settings'"))
  assert.ok(accountSection.indexOf("'my-profiles'") < accountSection.indexOf("'create-profile'"))
  assert.ok(accountSection.indexOf("'create-profile'") < accountSection.indexOf("'display-settings'"))
  assert.ok(accountSection.indexOf("'display-settings'") < accountSection.indexOf("'delete-account'"))
  assert.ok(accountSection.indexOf("'delete-account'") < accountSection.indexOf("'sign-out'"))
  assert.ok(component.includes('state: { ownerProfileId: currentProfile.id }'))
  assert.match(styles, /\.account-menu__section \+ \.account-menu__section[\s\S]*?border-top/)
})
