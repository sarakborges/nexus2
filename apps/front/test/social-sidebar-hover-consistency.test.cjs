const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readStyle(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('sidebar links match account menu hover and focus colors', () => {
  const globalSidebar = readStyle(
    'Components/Organisms/FloatingNavigationLinks/FloatingNavigationLinks.style.scss'
  )
  const socialSidebar = readStyle(
    'Components/Organisms/SocialSidebar/SocialSidebar.style.scss'
  )
  const accountMenuButton = readStyle('DesignSystem/Atoms/Button/Button.style.scss')

  for (const styles of [globalSidebar, socialSidebar]) {
    assert.ok(styles.includes('background: var(--color-primary)'))
    assert.ok(styles.includes('color: #fff'))
    assert.ok(styles.includes('&:focus-visible'))
    assert.ok(styles.includes('color: inherit'))
  }

  assert.ok(accountMenuButton.includes('background: var(--color-primary)'))
  assert.ok(accountMenuButton.includes('color: #fff'))
})
