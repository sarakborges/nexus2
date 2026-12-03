const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readStyle(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('profile and community sidebar links reuse the global sidebar hover palette', () => {
  const globalSidebar = readStyle(
    'Components/Organisms/FloatingNavigationLinks/FloatingNavigationLinks.style.scss'
  )
  const socialSidebar = readStyle(
    'Components/Organisms/SocialSidebar/SocialSidebar.style.scss'
  )

  assert.ok(globalSidebar.includes('background: var(--color-background)'))
  assert.ok(globalSidebar.includes('color: var(--color-primary-weak)'))
  assert.ok(socialSidebar.includes('background: var(--color-background)'))
  assert.ok(socialSidebar.includes('color: var(--color-primary-weak)'))
  assert.ok(socialSidebar.includes('color: var(--color-neutral)'))
  assert.ok(!socialSidebar.includes('color: #fff'))
})
